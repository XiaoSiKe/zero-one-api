import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import {
  evaluateChangedPaths,
  evaluateConsoleEntryReferences,
  validateManifest,
} from './verify-ui-boundary.mjs'

const manifest = validateManifest(
  JSON.parse(readFileSync(new URL('./ui-baseline.json', import.meta.url), 'utf8')),
)

test('validates the approved UI baseline manifest', () => {
  // The manifest owns the approval pointer; verify its actual immutable tag.
  assert.equal(execFileSync('git', ['rev-parse', '--verify', `${manifest.baseline_ref}^{commit}`], { encoding: 'utf8' }).trim(), manifest.baseline_commit)
  assert.ok(manifest.protected_paths.includes('visual-regression/tests/landing.public-data.spec.ts'))
  assert.equal(manifest.edge_build.console_source, 'deploy/zero-one/recovered-frontend/console')
  assert.ok(manifest.protected_paths.includes('visual-regression/tests/redeem.behavior.spec.ts'))
  assert.ok(manifest.protected_paths.includes('visual-regression/tests/version-baseline.spec.ts'))
  const auth = manifest.protected_surfaces.find(({ name }) => name === 'auth')
  assert.ok(auth.routes.includes('/forgot-password'))
  assert.ok(auth.routes.includes('/reset-password'))
  assert.ok(auth.paths.includes('visual-regression/tests/auth-recovery.behavior.spec.ts'))
  assert.ok(auth.paths.includes('visual-regression/tests/__screenshots__/chromium-desktop/console-register.png'))
  assert.ok(auth.paths.includes('visual-regression/tests/__screenshots__/chromium-mobile/console-register.png'))
  assert.ok(auth.paths.includes('visual-regression/tests/console.visual.spec.ts'))
  assert.ok(auth.paths.includes('deploy/zero-one/recovered-frontend/console/assets/password-recovery-v4/'))
  assert.ok(auth.paths.includes('deploy/zero-one/recovered-frontend/console/assets/password-recovery-v6/'))
  const redeem = manifest.protected_surfaces.find(({ name }) => name === 'redeem-benefits-mystery-box')
  assert.ok(redeem.paths.includes('frontend/src/api/redeem.ts'))
  assert.ok(redeem.paths.includes('visual-regression/tests/redeem.behavior.spec.ts'))
  assert.deepEqual(
    manifest.protected_surfaces.map(({ name }) => name),
    [
      'landing-home',
      'auth',
      'console-shell',
      'header-navigation-entries',
      'affiliate-attribution',
      'online-recharge-and-custom-pages',
      'cn-provider-management',
      'online-image-generation',
      'model-plaza-pricing',
      'redeem-benefits-mystery-box',
      'admin-consumption-and-date-panels',
      'canvas-studio',
      'usage-risk-and-payment-results',
    ],
  )

  const pages = manifest.protected_surfaces.find(({ name }) => name === 'usage-risk-and-payment-results')
  assert.deepEqual(pages.routes, ['/usage', '/admin/usage', '/admin/risk-control', '/payment/result'])
  assert.ok(pages.paths.includes('visual-regression/tests/console-pages.behavior.spec.ts'))
  assert.ok(pages.paths.includes('deploy/zero-one/recovered-frontend/console/assets/console-pages-v1/'))

  const studio = manifest.protected_surfaces.find(({ name }) => name === 'canvas-studio')
  assert.ok(studio.routes.includes('/studio/'))
  assert.ok(studio.paths.includes('studio/'))
  assert.ok(studio.paths.includes('deploy/zero-one/recovered-frontend/studio/'))

  // 二开消费卡片与日期修复必须同时具有 UI 快照覆盖和逐文件永久保留。
  const consumption = manifest.protected_surfaces.find(({ name }) => name === 'admin-consumption-and-date-panels')
  assert.deepEqual(consumption.routes, ['/admin/dashboard', '/dashboard', '/admin/usage', '/usage'])
  assert.ok(manifest.protected_paths.includes('visual-regression/tests/usage-account-cost.behavior.spec.ts'))
  const registry = JSON.parse(readFileSync(new URL('../upstream-baseline.json', import.meta.url), 'utf8'))
  for (const path of [
    'frontend/src/views/admin/DashboardView.vue',
    'frontend/src/views/admin/__tests__/DashboardView.spec.ts',
    'deploy/zero-one/build-cn-provider-shell.mjs',
    'deploy/zero-one/build-cn-provider-shell.test.mjs',
    'deploy/zero-one/recovered-frontend/console/assets/zero-one-floating-panels-v1.js',
    'deploy/zero-one/recovered-frontend/console/index.html',
    'visual-regression/tests/dashboard-spend.behavior.spec.ts',
    'visual-regression/tests/__screenshots__/chromium-mobile/console-dashboard-spend-cards.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-dashboard-spend-cards.png',
    'docs/adr/0010-admin-billing-finance-and-date-panels.md',
    'docs/adr/0012-admin-dashboard-consumption.md',
  ]) {
    assert.ok(registry.preserve_on_upstream_sync.includes(path), `缺少二开验收/合同保护：${path}`)
  }

  const onlineImage = manifest.protected_surfaces.find(({ name }) => name === 'online-image-generation')
  assert.ok(onlineImage.paths.includes('deploy/zero-one/recovered-frontend/console/assets/online-image-v12/'))
  for (const path of [
    'frontend/src/entries/onlineImage.ts',
    'frontend/src/components/layout/AppSidebar.vue',
    'frontend/src/components/layout/__tests__/AppSidebar.spec.ts',
    'visual-regression/tests/console.online-image.spec.ts',
    'deploy/zero-one/recovered-frontend/console/assets/online-image-v12/online-image.js',
    'docs/adr/0007-configurable-console-navigation.md',
  ]) assert.ok(registry.preserve_on_upstream_sync.includes(path), `缺少在线生图永久保护：${path}`)
  for (const project of ['chromium-desktop', 'chromium-mobile']) {
    for (const state of ['sidebar', 'empty']) {
      const path = `visual-regression/tests/__screenshots__/${project}/console-online-image-new-user-${state}.png`
      assert.ok(manifest.protected_paths.includes(path), `缺少在线生图截图保护：${path}`)
      assert.ok(registry.preserve_on_upstream_sync.includes(path), `缺少在线生图永久保护：${path}`)
    }
  }

  const cnProviderManagement = manifest.protected_surfaces.find(
    ({ name }) => name === 'cn-provider-management',
  )
  assert.ok(cnProviderManagement)
  assert.deepEqual(cnProviderManagement.routes, [
    '/admin/groups',
    '/admin/accounts',
    '/admin/channels/pricing',
    '/admin/channels/monitor',
    '/admin/ops',
    '/admin/subscriptions',
    '/admin/settings',
    '/monitor',
  ])
  assert.ok(cnProviderManagement.paths.includes('frontend/src/entries/cnProviderAdmin.ts'))
  assert.ok(
    cnProviderManagement.paths.includes(
      'deploy/zero-one/recovered-frontend/console/assets/cn-provider-admin-v1/',
    ),
  )
  assert.ok(
    cnProviderManagement.paths.includes(
      'deploy/zero-one/recovered-frontend/console/assets/cn-provider-admin-v2/',
    ),
  )
  assert.ok(
    cnProviderManagement.paths.includes(
      'deploy/zero-one/recovered-frontend/console/assets/cn-provider-shell-v1/',
    ),
  )
  assert.ok(cnProviderManagement.paths.includes('visual-regression/tests/console.cn-platforms.spec.ts'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-admin-v5/'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-shell-v8/'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-shell-v10/'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-shell-v11/'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-admin-v8/'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-admin-v9/'))
  assert.ok(cnProviderManagement.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-admin-v10/'))
  assert.ok(
    cnProviderManagement.paths.includes(
      'visual-regression/tests/__screenshots__/chromium-desktop/console-accounts-cn-protocol-guidance.png',
    ),
  )
  assert.ok(
    cnProviderManagement.paths.includes(
      'visual-regression/tests/__screenshots__/chromium-mobile/console-accounts-cn-protocol-guidance.png',
    ),
  )

  const consoleShell = manifest.protected_surfaces.find(({ name }) => name === 'console-shell')
  assert.ok(consoleShell)
  assert.ok(consoleShell.paths.includes('visual-regression/tests/fixtures/api.ts'))
  assert.ok(consoleShell.paths.includes('visual-regression/tests/version-baseline.spec.ts'))

  assert.ok(consumption.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-shell-v10/'))
  assert.ok(consumption.paths.includes('deploy/zero-one/recovered-frontend/console/assets/cn-provider-shell-v11/'))
  assert.ok(consumption.paths.includes('visual-regression/tests/usage-account-cost.behavior.spec.ts'))
  assert.ok(registry.preserve_on_upstream_sync.includes('docs/adr/0016-billing-rate-display-clarity.md'))

  const onlineRecharge = manifest.protected_surfaces.find(
    ({ name }) => name === 'online-recharge-and-custom-pages',
  )
  assert.ok(onlineRecharge)
  assert.deepEqual(onlineRecharge.routes, ['/dashboard', '/redeem', '/custom/{id}'])
  assert.ok(onlineRecharge.paths.includes('frontend/src/utils/online-recharge.ts'))
  assert.ok(
    onlineRecharge.paths.includes(
      'deploy/zero-one/recovered-frontend/console/assets/zero-one-redeem-actions-v1.js',
    ),
  )

  const affiliate = manifest.protected_surfaces.find(
    ({ name }) => name === 'affiliate-attribution',
  )
  assert.ok(affiliate)
  assert.deepEqual(affiliate.routes, [
    '/affiliate',
    '/admin/settings',
    '/admin/affiliates',
    '/admin/affiliates/invites',
    '/admin/affiliates/invites?section=customers',
    '/admin/affiliates/invites?section=customers&user_id={id}',
    '/admin/affiliates/invites?section=exclusive_agents',
    '/admin/affiliates/invites?section=exclusive_agents&user_id={id}',
    '/admin/affiliates/invites?section=settings',
    '/admin/affiliates/rebates',
    '/admin/affiliates/transfers',
  ])
  assert.deepEqual(affiliate.paths, [
    'frontend/src/components/layout/AppHeader.vue',
    'frontend/src/components/layout/AppSidebar.vue',
    'frontend/src/components/layout/__tests__/AppHeader.affiliateTitle.spec.ts',
    'frontend/src/components/layout/__tests__/AppSidebar.spec.ts',
    'frontend/src/views/user/AffiliateView.vue',
    'frontend/src/views/user/__tests__/AffiliateView.spec.ts',
    'frontend/src/views/admin/SettingsView.vue',
    'frontend/src/views/admin/__tests__/SettingsView.spec.ts',
    'frontend/src/views/admin/affiliates/AdminAffiliateCustomerDetail.vue',
    'frontend/src/views/admin/affiliates/AdminAffiliateCustomers.vue',
    'frontend/src/views/admin/affiliates/AdminAffiliateInvitesView.vue',
    'frontend/src/views/admin/affiliates/AdminAffiliateSettingsPanel.vue',
    'frontend/src/views/admin/affiliates/AdminAffiliateRecordsTable.vue',
    'frontend/src/views/admin/affiliates/AdminAffiliateTransfersView.vue',
    'frontend/src/views/admin/affiliates/AdminAffiliateWorkspace.vue',
    'frontend/src/views/admin/affiliates/__tests__/AdminAffiliateCustomerDetail.spec.ts',
    'frontend/src/views/admin/affiliates/__tests__/AdminAffiliateCustomers.spec.ts',
    'frontend/src/views/admin/affiliates/__tests__/AdminAffiliateSettingsPanel.spec.ts',
    'frontend/src/views/admin/affiliates/__tests__/AdminAffiliateRecordsTable.spec.ts',
    'frontend/src/views/admin/affiliates/__tests__/AdminAffiliateWorkspace.spec.ts',
    'frontend/src/api/admin/affiliates.ts',
    'frontend/src/i18n/locales/en/admin/overview.ts',
    'frontend/src/i18n/locales/zh/admin/overview.ts',
    'deploy/zero-one/recovered-frontend/console/index.html',
    'deploy/zero-one/recovered-frontend/console/assets/zero-one-affiliate-admin-v1.js',
    'deploy/zero-one/recovered-frontend/console/assets/zero-one-affiliate-admin-v1.css',
    'deploy/zero-one/recovered-frontend/console/assets/zero-one-header-custom-menu-v1.css',
    'deploy/zero-one/recovered-frontend/console/assets/zero-one-header-custom-menu-v1.js',
    'deploy/zero-one/test-live-routing.sh',
    'deploy/zero-one/test-routing.sh',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-affiliate-customers.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-announcement-editor.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-channel-status-v1.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-dashboard-date-picker.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-model-plaza-pricing.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-redeem-benefit.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-redeem-mystery-box.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-shell-dark-collapsed.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-shell-light-expanded.png',
    'visual-regression/tests/__screenshots__/chromium-desktop/console-user-redeem.png',
    'visual-regression/tests/__screenshots__/chromium-mobile/console-affiliate-customers.png',
    'visual-regression/tests/console.visual.spec.ts',
    'visual-regression/tests/fixtures/api.ts',
  ])
})

test('accepts a multi-segment immutable UI approval slug', () => {
  assert.doesNotThrow(() => validateManifest({
    ...manifest,
    baseline_ref: 'ui-approved-2026-09-09-v024-convergence',
  }))
})

test('rejects protected UI changes while allowing API compatibility files', () => {
  assert.deepEqual(
    evaluateChangedPaths(
      [
        'frontend/package.json',
        'frontend/pnpm-lock.yaml',
        'frontend/postcss.config.js',
        'frontend/public/logo.svg',
        'frontend/src/components/layout/AppLayout.vue',
        'frontend/src/views/admin/RedeemView.vue',
        'landing/package.json',
        'landing/package-lock.json',
        'landing/public/favicon.svg',
        'landing/src/styles.css',
        'deploy/zero-one/recovered-frontend/console/index.html',
        'deploy/zero-one/test-live-routing.sh',
        'deploy/zero-one/test-routing.sh',
        'visual-regression/tests/console.visual.spec.ts',
        'visual-regression/tests/fixtures/api.ts',
        'frontend/src/api/admin/redeem.ts',
        'frontend/src/types/index.ts',
      ],
      manifest,
    ),
    [
      'deploy/zero-one/recovered-frontend/console/index.html',
      'deploy/zero-one/test-live-routing.sh',
      'deploy/zero-one/test-routing.sh',
      'frontend/package.json',
      'frontend/pnpm-lock.yaml',
      'frontend/postcss.config.js',
      'frontend/public/logo.svg',
      'frontend/src/components/layout/AppLayout.vue',
      'frontend/src/views/admin/RedeemView.vue',
      'landing/package-lock.json',
      'landing/package.json',
      'landing/public/favicon.svg',
      'landing/src/styles.css',
      'visual-regression/tests/console.visual.spec.ts',
      'visual-regression/tests/fixtures/api.ts',
    ],
  )
})

test('requires compatibility paths to be inside protected source paths', () => {
  const invalid = structuredClone(manifest)
  invalid.compatibility_paths.push('backend/internal/service/')
  assert.throws(() => validateManifest(invalid), /outside protected paths/)
})

test('requires the console entry to keep the approved asset references', () => {
  const approved = [
    '<script type="module">await import("/assets/pricing-autofill-fix/index-approved.js")</script>',
    '<link rel="stylesheet" href="/assets/index-approved.css">',
  ].join('')
  assert.deepEqual(evaluateConsoleEntryReferences(approved, approved, 'console/index.html'), [])
  assert.deepEqual(
    evaluateConsoleEntryReferences(
      approved.replace('index-approved.js', 'repaired/index.js'),
      approved,
      'console/index.html',
    ),
    ['console/index.html asset references differ from approved baseline'],
  )
})

test('compatibility builds accept evolved output and reject changes to published assets', () => {
  const root = mkdtempSync(join(tmpdir(), 'frozen-build-contract-'))
  try {
    const scripts = join(root, 'deploy/zero-one')
    const assets = join(scripts, 'recovered-frontend/console/assets')
    const bin = join(root, 'bin')
    mkdirSync(assets, { recursive: true })
    mkdirSync(bin)
    writeFileSync(join(assets, 'published.js'), 'historical output')
    symlinkSync('.', join(assets, 'historical-alias'))
    copyFileSync(new URL('../../deploy/zero-one/verify-frozen-console-build.mjs', import.meta.url), join(scripts, 'verify-frozen-console-build.mjs'))
    writeFileSync(join(bin, 'pnpm'), `#!/usr/bin/env node
const fs = require('node:fs')
fs.writeFileSync(process.env.ZERO_ONE_FROZEN_BUILD_ROOT + '/different-output.js', 'evolved API caller source')
if (process.env.FROZEN_TEST_MUTATION === 'true') fs.writeFileSync(process.env.FROZEN_TEST_ASSET, 'unexpected rewrite')
`)
    chmodSync(join(bin, 'pnpm'), 0o755)
    const run = (mutation) => spawnSync(process.execPath, [join(scripts, 'verify-frozen-console-build.mjs'), 'cn-provider-admin'], {
      encoding: 'utf8',
      env: { ...process.env, PATH: `${bin}:${process.env.PATH}`, FROZEN_TEST_ASSET: join(assets, 'published.js'), FROZEN_TEST_MUTATION: String(mutation) },
    })
    const compatible = run(false)
    assert.equal(compatible.status, 0, compatible.stderr)
    assert.equal(readFileSync(join(assets, 'published.js'), 'utf8'), 'historical output')
    const mutation = run(true)
    assert.notEqual(mutation.status, 0)
    assert.match(mutation.stderr, /modified frozen production assets/)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('protects lazy route import-map destinations as Console entry references', () => {
  const entry = '<script type="importmap">{"imports":{"/assets/old.js":"/assets/new.js"}}</script>'
  assert.deepEqual(evaluateConsoleEntryReferences(entry, entry, 'index.html'), [])
  assert.equal(evaluateConsoleEntryReferences(entry.replace('new.js', 'unreviewed.js'), entry, 'index.html').length, 1)
})
