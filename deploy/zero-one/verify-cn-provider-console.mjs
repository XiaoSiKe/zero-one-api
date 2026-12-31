import {
  existsSync,
  lstatSync,
  readFileSync,
  readdirSync,
  readlinkSync,
} from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  APPROVED_SHELL_SOURCE,
  CN_PROVIDER_SHELL_ASSET,
  CN_PROVIDER_SHELL_DIRECTORY,
  ADMIN_MANAGEMENT_PASSWORD_RECOVERY_DIRECTORY,
  PASSWORD_RECOVERY_PAGES,
  adminManagementRecoveryOverrides,
  nativeSettingsNavigationRuntimeSource,
  BILLING_CLARITY_SHELL_DIRECTORY,
  USAGE_ACCOUNT_COST_RUNTIME_ASSET,
  patchApprovedShell,
  usageAccountCostEntrySource,
  usageAccountCostRuntimeSource,
  USAGE_ACCOUNT_COST_SHELL_DIRECTORY,
  adminManagementEntrySource,
} from './build-cn-provider-shell.mjs'

function read(path, label) {
  if (!existsSync(path)) throw new Error(`${label} is missing: ${path}`)
  return readFileSync(path, 'utf8')
}

function requireMarkers(source, markers, label) {
  const missing = markers.filter((marker) => !source.includes(marker))
  if (missing.length > 0) {
    throw new Error(`${label} is missing contracts: ${missing.join(', ')}`)
  }
}

function collectJavaScriptClosure(directory, roots, label) {
  const javascriptAssets = new Set(
    readdirSync(directory).filter((name) => name.endsWith('.js')),
  )
  const reachableAssets = new Set()
  const queue = [...roots]
  const localJavaScriptReference = /["']\.\/([^"']+\.js)["']/g
  while (queue.length > 0) {
    const name = queue.pop()
    if (!name || reachableAssets.has(name)) continue
    if (!javascriptAssets.has(name)) {
      throw new Error(`${label} reachable JavaScript asset is missing: ${name}`)
    }
    reachableAssets.add(name)
    const source = read(resolve(directory, name), `${label} asset ${name}`)
    for (const match of source.matchAll(localJavaScriptReference)) queue.push(match[1])
  }
  const unreachableAssets = [...javascriptAssets].filter((name) => !reachableAssets.has(name))
  if (unreachableAssets.length > 0) {
    throw new Error(`${label} JavaScript assets are unreachable: ${unreachableAssets.join(', ')}`)
  }
  return [...reachableAssets]
    .sort()
    .map((name) => read(resolve(directory, name), `${label} asset ${name}`))
    .join('\n')
}

export function verifyCNProviderConsole(consoleDir) {
  const index = read(resolve(consoleDir, 'index.html'), 'Console entry')
  // The deployed shell still owns route guards. Browser module resolution
  // substitutes these pages before either the shell or its lazy routes run.
  const map = index.match(/<script type="importmap"[^>]*>([\s\S]*?)<\/script>/)
  if (!map || map.index > index.indexOf('<script type="module"')) {
    throw new Error('Console route import map must precede the shell')
  }
  const { imports } = JSON.parse(map[1])
  const pageModules = {
    'cn-provider-shell-v12/UsageView-dsXbJO6P.js': 'admin-usage.js',
    'cn-provider-shell-v12/UsageView-Ot-TZ_pU.js': 'user-usage.js',
    'cn-provider-shell-v12/RiskControlView-Hkcc-he9.js': 'risk-control.js',
    'cn-provider-shell-v12/PaymentResultView-v182-balance-refresh.js': 'payment-result.js',
    'cn-provider-shell-v11/usage-account-cost-visibility-v1.js': 'usage-preference.js',
  }
  for (const [source, entry] of Object.entries(pageModules)) {
    if (imports['/assets/' + source] !== '/assets/console-pages-v2/' + entry) {
      throw new Error('Missing current Console module for ' + source)
    }
  }
  const pages = resolve(consoleDir, 'assets/console-pages-v2')
  const modules = collectJavaScriptClosure(pages, Object.values(pageModules), 'Current Console pages')
  requireMarkers(modules, ['token_search', 'risk_control_log_only', 'toggle-account-cost', 'gemini-4-helium',
    '/payment/public/orders/resolve', 'data-zero-one-page'], 'Current Console pages')
  read(resolve(pages, 'console-pages.css'), 'Current Console stylesheet')
  const registrationStart = index.indexOf('      if (isRegistrationEntry) {')
  const standardStart = index.indexOf('      } else {', registrationStart)
  const entryEnd = index.indexOf(
    '      await import("/assets/zero-one-floating-panels-v1.js?v=3")',
    standardStart,
  )
  if (registrationStart < 0 || standardStart < 0 || entryEnd < 0) {
    throw new Error('Console entry registration and standard branches are missing')
  }
  const registrationEntry = index.slice(registrationStart, standardStart)
  const standardEntry = index.slice(standardStart, entryEnd)
  const adapterImport = 'import("/assets/cn-provider-admin-v14/cn-provider-admin.js")'
  const shellImport = `import("/assets/${CN_PROVIDER_SHELL_ASSET}")`
  requireMarkers(registrationEntry, [adapterImport, shellImport], 'Registration Console entry')
  requireMarkers(standardEntry, [`await ${adapterImport}`, `await ${shellImport}`], 'Standard Console entry')
  if (
    registrationEntry.indexOf(adapterImport) > registrationEntry.indexOf(shellImport) ||
    standardEntry.indexOf(adapterImport) > standardEntry.indexOf(shellImport)
  ) {
    throw new Error('CN Provider route seam must start before the approved Console shell')
  }

  const approvedShell = read(
    resolve(consoleDir, 'assets', APPROVED_SHELL_SOURCE),
    'Approved Console shell',
  )
  const cnProviderShell = read(
    resolve(consoleDir, 'assets', CN_PROVIDER_SHELL_ASSET),
    'CN Provider approved Console shell',
  )
  const billingClarityShell = read(
    resolve(consoleDir, 'assets', BILLING_CLARITY_SHELL_DIRECTORY, APPROVED_SHELL_SOURCE),
    'Billing clarity Console shell',
  )
  if (billingClarityShell !== patchApprovedShell(approvedShell)) {
    throw new Error('Billing clarity Console shell differs from the approved shell outside its router seam')
  }
  if (cnProviderShell !== adminManagementEntrySource(billingClarityShell)) {
    throw new Error('CN Provider v12 differs outside the Usage visibility and settings route seams')
  }
  if (read(resolve(consoleDir, 'assets', USAGE_ACCOUNT_COST_SHELL_DIRECTORY, APPROVED_SHELL_SOURCE), 'Usage visibility shell') !== usageAccountCostEntrySource()) {
    throw new Error('Historical v11 Usage visibility shell changed')
  }
  const assetsDirectory = resolve(consoleDir, 'assets')
  if (read(resolve(assetsDirectory, 'zero-one-header-custom-menu-v2.js'), 'Native settings navigation') !== nativeSettingsNavigationRuntimeSource(read(resolve(assetsDirectory, 'zero-one-header-custom-menu-v1.js'), 'Historical navigation'))) throw new Error('Native navigation runtime differs outside its ownership guards')
  const shellDirectory = resolve(assetsDirectory, CN_PROVIDER_SHELL_DIRECTORY)
  const shellEntryPath = resolve(shellDirectory, APPROVED_SHELL_SOURCE)
  if (!lstatSync(shellEntryPath).isFile() || lstatSync(shellEntryPath).isSymbolicLink()) {
    throw new Error('CN Provider approved shell entry must be a regular generated file')
  }
  const actualShellEntries = readdirSync(shellDirectory).sort()
  const billingClarityDirectory = resolve(assetsDirectory, BILLING_CLARITY_SHELL_DIRECTORY)
  const expectedLinks = readdirSync(billingClarityDirectory)
    .filter((name) => name !== APPROVED_SHELL_SOURCE && !Object.hasOwn(PASSWORD_RECOVERY_PAGES, name))
    .sort()
  const expectedShellEntries = [...expectedLinks, APPROVED_SHELL_SOURCE, ...Object.keys(PASSWORD_RECOVERY_PAGES)].sort()
  if (actualShellEntries.join('\n') !== expectedShellEntries.join('\n')) {
    throw new Error('CN Provider approved shell namespace is missing or contains extra assets')
  }
  for (const name of expectedLinks) {
    const linkPath = resolve(shellDirectory, name)
    if (!lstatSync(linkPath).isSymbolicLink() || readlinkSync(linkPath) !== `../${BILLING_CLARITY_SHELL_DIRECTORY}/${name}`) {
      throw new Error(`CN Provider approved shell asset is not the expected relative symlink: ${name}`)
    }
  }
  for (const [name, target] of Object.entries(PASSWORD_RECOVERY_PAGES)) {
    const expected = `export { default } from '../${ADMIN_MANAGEMENT_PASSWORD_RECOVERY_DIRECTORY}/${target.split('/').at(-1)}';\n`
    if (read(resolve(shellDirectory, name), 'Recovery entry') !== expected) throw new Error('Recovery entry must share the current shell runtime')
  }
  for (const [name, content] of adminManagementRecoveryOverrides(assetsDirectory)) {
    if (read(resolve(assetsDirectory, ADMIN_MANAGEMENT_PASSWORD_RECOVERY_DIRECTORY, name), 'Recovery module') !== content) throw new Error('Recovery runtime differs outside its namespace remap')
  }
  if (read(resolve(assetsDirectory, USAGE_ACCOUNT_COST_SHELL_DIRECTORY, USAGE_ACCOUNT_COST_RUNTIME_ASSET), 'Usage account cost runtime') !== usageAccountCostRuntimeSource()) {
    throw new Error('Usage account cost runtime differs from its generator')
  }
  requireMarkers(billingClarityShell, [
    'zero-one-cn-provider-route-placeholder-v1.js',
    '__ZERO_ONE_CN_PROVIDER_SHELL_MOUNTED__',
  ], 'CN Provider approved Console shell')
  const routePlaceholder = read(
    resolve(consoleDir, 'assets/zero-one-cn-provider-route-placeholder-v1.js'),
    'CN Provider approved route placeholder',
  )
  requireMarkers(routePlaceholder, [
    './vendor-vue-iKpM1E08.js',
    './AppLayout.vue_vue_type_script_setup_true_lang-gmb2csy1.js',
    'ZeroOneCNProviderRoutePlaceholder',
    'data-zero-one-cn-provider-placeholder',
  ], 'CN Provider approved route placeholder')
  const namespacedRoutePlaceholder = read(
    resolve(shellDirectory, 'zero-one-cn-provider-route-placeholder-v1.js'),
    'Namespaced CN Provider approved route placeholder',
  )
  if (namespacedRoutePlaceholder !== routePlaceholder) {
    throw new Error('CN Provider namespaced route placeholder differs from its approved source')
  }

  const legacyAdapterDirectory = resolve(consoleDir, 'assets/cn-provider-admin-v1')
  const legacyModuleSource = collectJavaScriptClosure(
    legacyAdapterDirectory,
    [
      'cn-provider-admin.js',
      // These roots were referenced by immutable v1 entry responses before the
      // current entry was deployed. Cached entries must retain their full closure.
      'cnProviderAdminLeaf-5Wps3W0p.js',
      'cnProviderAdminLeaf-D2Wwc1yV.js',
      'cnProviderAdminLeaf-B-djDzla.js',
    ],
    'Legacy CN Provider Admin',
  )
  requireMarkers(legacyModuleSource, [
    '/admin/accounts', '/admin/groups', 'Kimi', 'Zhipu GLM', 'DeepSeek',
    'account_mode', 'api_protocol', 'adaptive', 'api_base_urls',
    'https://api.moonshot.cn/v1', 'https://open.bigmodel.cn/api/paas/v4',
    'https://api.deepseek.com',
  ], 'Legacy CN Provider Admin route adapter')

  const catalogAdapterDirectory = resolve(consoleDir, 'assets/cn-provider-admin-v7')
  const catalogModuleSource = collectJavaScriptClosure(
    catalogAdapterDirectory,
    ['cn-provider-admin.js'],
    'CN Provider catalog',
  )
  requireMarkers(catalogModuleSource, [
    '/admin/channels/pricing', '/admin/channels/monitor', '/admin/ops', '/admin/subscriptions',
    '__ZERO_ONE_NAVIGATION_RECONCILIATION__', 'provider-catalog-admin',
    '/assets/cn-provider-admin-v7/cn-provider-admin.css',
    'ops-platform-filter', 'subscription-platform-filter',
  ], 'CN Provider catalog route adapter')

  const adapterDirectory = resolve(consoleDir, 'assets/cn-provider-admin-v14')
  const adapterEntry = read(
    resolve(adapterDirectory, 'cn-provider-admin.js'),
    'CN Provider Admin route adapter',
  )
  if (Buffer.byteLength(adapterEntry, 'utf8') > 50_000) {
    throw new Error('CN Provider route seam eagerly includes the leaf application runtime')
  }
  const stylesheet = read(
    resolve(adapterDirectory, 'cn-provider-admin.css'),
    'CN Provider Admin stylesheet',
  )
  const moduleSource = collectJavaScriptClosure(
    adapterDirectory,
    ['cn-provider-admin.js'],
    'CN Provider',
  )

  requireMarkers(moduleSource, [
    '/admin/accounts', '/admin/groups', '/admin/channels/pricing',
    '/admin/channels/monitor', '/monitor', '/admin/ops', '/admin/subscriptions',
    '__ZERO_ONE_NAVIGATION_RECONCILIATION__', 'provider-catalog-admin',
    '__ZERO_ONE_CN_PROVIDER_SHELL_MOUNTED__', 'Management page failed to load',
    '/assets/cn-provider-admin-v14/cn-provider-admin.css',
    '/admin/settings', 'admin-api-keys', 'grok-model-diagnostics', 'image_count_billing',
    'frontend_url_allowlist', 'geminiGroundingPricing', 'create-search-price',
    'Current Account Rate', 'Upstream Declared Rate (Observed)', 'MiniMax',
    'admin.accounts.useCustomTestModel', 'admin.accounts.emptyTestModelsHint', '(P2/P3)',
  ], 'CN Provider Admin route adapter')
  requireMarkers(stylesheet, [
    'table-page-layout', 'table-scroll-container',
    'body.zero-one-provider-catalog-admin-active .border-pink-500',
    'body.zero-one-provider-catalog-admin-active .border-indigo-500',
    'body.zero-one-provider-catalog-admin-active .border-teal-500',
    'body.zero-one-provider-catalog-admin-active .bg-amber-500',
    'body.zero-one-provider-catalog-admin-active .bg-slate-400',
  ], 'CN Provider Admin stylesheet')

  return {
    shell: `/assets/${CN_PROVIDER_SHELL_ASSET}`,
    legacyModule: '/assets/cn-provider-admin-v1/cn-provider-admin.js',
    catalogModule: '/assets/cn-provider-admin-v7/cn-provider-admin.js',
    module: '/assets/cn-provider-admin-v14/cn-provider-admin.js',
    stylesheet: '/assets/cn-provider-admin-v14/cn-provider-admin.css',
  }
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : ''
if (invokedPath === fileURLToPath(import.meta.url)) {
  try {
    const consoleDir = process.argv[2]
    if (!consoleDir) throw new Error('usage: node verify-cn-provider-console.mjs CONSOLE_DIR')
    const assets = verifyCNProviderConsole(resolve(consoleDir))
    console.log(`CN Provider Console contract OK (${Object.values(assets).join(', ')})`)
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}
