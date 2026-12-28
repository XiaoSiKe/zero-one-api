import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { adapterBoundary } from './vite.adapter-boundary'

const root = fileURLToPath(new URL('.', import.meta.url))
const output = process.env.ZERO_ONE_FROZEN_BUILD_ROOT ||
  resolve(root, '../deploy/zero-one/recovered-frontend/console/assets')

export default defineConfig({
  root,
  publicDir: false,
  plugins: [vue(), adapterBoundary(), {
    name: 'zero-one-console-route-entries',
    generateBundle() {
      for (const name of ['admin-usage', 'user-usage', 'risk-control', 'payment-result']) {
        // Use the shell's own Vue and layout for protected pages. The public
        // payment return has no sidebar and must also work without a session.
        const entry = `import { createConsolePage } from './console-pages.js'\n`
        const source = name === 'payment-result'
          ? entry + `export default createConsolePage('${name}')\n`
          : entry + `import { k as createVNode } from '../cn-provider-shell-v12/vendor-vue-iKpM1E08.js'
import { _ as AppLayout } from '../cn-provider-shell-v12/AppLayout.vue_vue_type_script_setup_true_lang-gmb2csy1.js'
const page = createConsolePage('${name}')
export default {
  render() {
    return createVNode(AppLayout, null, { default: () => [createVNode(page)] })
  },
}
`
        this.emitFile({
          type: 'asset',
          fileName: name + '.js',
          source,
        })
      }
    },
  }],
  resolve: {
    alias: { '@': resolve(root, 'src'), 'vue-i18n': 'vue-i18n/dist/vue-i18n.runtime.esm-bundler.js' },
  },
  define: { __INTLIFY_JIT_COMPILATION__: true, 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    outDir: resolve(output, 'console-pages-v1'),
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: {
      entry: {
        'console-pages': resolve(root, 'src/entries/consolePage.ts'),
        'usage-preference': resolve(root, 'src/utils/usagePreference.ts'),
      },
      formats: ['es'],
      fileName: (_format, name) => name + '.js',
      cssFileName: 'console-pages',
    },
  },
})
