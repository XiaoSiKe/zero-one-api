import { expect, test } from '@playwright/test'
import { regularUser, seedConsole } from './fixtures/api'

const origin = 'http://127.0.0.1:4173'

for (const admin of [false, true]) {
  test('mounts one current ' + (admin ? 'admin' : 'user') + ' usage page without opening a second shell', async ({ page }) => {
    await seedConsole(page, 'v1', admin ? {} : { user: regularUser })
    const errors: Error[] = []
    page.on('pageerror', error => errors.push(error))
    const path = admin ? '/admin/usage' : '/usage'
    const list = page.waitForResponse(response => new URL(response.url()).pathname === '/api/v1' + path)
    await page.goto(origin + path)
    await list
    const host = page.locator('[data-zero-one-page="' + (admin ? 'admin-usage' : 'user-usage') + '"]')
    await expect(host.getByText('总请求数', { exact: true }).first()).toBeVisible()
    if (!admin) await expect(host.getByText('17', { exact: true }).first()).toBeVisible()
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.getByTestId('toggle-account-cost')).toHaveCount(admin ? 1 : 0)
    expect(errors).toEqual([])
  })
}

test('separates counted and log-only safety events on the recovered risk page', async ({ page }) => {
  await seedConsole(page, 'v1', { riskControlEnabled: true })
  const errors: Error[] = []
  page.on('pageerror', error => errors.push(error))
  await page.route('**/api/v1/admin/risk-control/**', async route => {
    const path = new URL(route.request().url()).pathname
    const row = {
      user_id: 3, action: 'openai_safety', provider: 'openai', model: 'gpt-5.4', endpoint: '/v1/responses',
      highest_category: 'openai_safety:invalid_prompt', highest_score: 1, flagged: true,
      category_scores: {}, threshold_snapshot: {}, created_at: '2026-12-26T12:00:00Z',
    }
    const data = path.endsWith('/logs')
      ? { items: [
        { ...row, id: 2, mode: 'post_upstream', violation_count: 2 },
        { ...row, id: 1, mode: 'risk_control_log_only', violation_count: 0 },
      ], total: 2, page: 1, page_size: 20, pages: 1 }
      : { enabled: true, risk_control_enabled: true, mode: 'observe', excluded_accounts: [], api_key_statuses: [], thresholds: {}, group_ids: [] }
    await route.fulfill({ json: { code: 0, message: 'ok', data } })
  })
  await page.goto(origin + '/admin/risk-control')
  const host = page.locator('[data-zero-one-page="risk-control"]')
  await expect(host.getByRole('button', { name: '内容审计设置' })).toBeVisible()
  await expect(host.locator('span.bg-red-100').filter({ hasText: '上游安全拒绝' }).first()).toBeVisible()
  await expect(host.locator('span.bg-pink-100').filter({ hasText: '上游安全拒绝' }).first()).toBeVisible()
  expect(errors).toEqual([])
})

test('public payment return polls until fulfilled without signing in or creating an order', async ({ page }) => {
  await seedConsole(page, 'v1', { authenticated: false })
  const requests: string[] = []
  await page.route('**/api/v1/payment/**', async route => {
    const request = route.request()
    requests.push(new URL(request.url()).pathname)
    const status = requests.length === 1 ? 'PENDING' : 'COMPLETED'
    await route.fulfill({ json: { code: 0, message: 'ok', data: { out_trade_no: 'fixture', status, paid: status === 'COMPLETED' } } })
  })
  await page.goto(origin + '/payment/result?resume_token=fixture-only')
  const host = page.locator('[data-zero-one-page="payment-result"]')
  await expect(host.getByRole('heading', { name: '支付处理中' })).toBeVisible()
  await expect(host.getByRole('heading', { name: '支付成功' })).toBeVisible()
  expect(requests).toEqual(Array(2).fill('/api/v1/payment/public/orders/resolve'))
  await expect(page.locator('aside')).toHaveCount(0)
})

test('a user cannot open an administrator leaf or issue its data requests', async ({ page }) => {
  await seedConsole(page, 'v1', { user: regularUser, riskControlEnabled: true })
  const reads: string[] = []
  page.on('request', request => {
    const path = new URL(request.url()).pathname
    if (/^\/api\/v1\/admin\/(usage|risk-control)\b/.test(path)) reads.push(path)
  })
  for (const path of ['/admin/usage', '/admin/risk-control']) {
    await page.goto(origin + path)
    await expect(page).toHaveURL(/\/dashboard(?:[?#]|$)/)
    await expect(page.locator('[data-zero-one-page]')).toHaveCount(0)
  }
  expect(reads).toEqual([])
})
