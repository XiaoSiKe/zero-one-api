import { createApp, h, shallowRef, type Component, type ComponentPublicInstance } from 'vue'
import { createPinia, disposePinia } from 'pinia'
import { RouterLink, routeLocationKey, routerKey } from 'vue-router'
import Toast from '@/components/common/Toast.vue'
import i18n, { initI18n, loadLocaleMessages } from '@/i18n'
import { useAppStore } from '@/stores/app'
import { useAuthStore } from '@/stores/auth'

const loaders = {
  'admin-usage': () => import('@/views/admin/UsageView.vue'),
  'user-usage': () => import('@/views/user/UsageView.vue'),
  'risk-control': () => import('@/views/admin/RiskControlView.vue'),
  'payment-result': () => import('@/views/user/PaymentResultView.vue'),
}

type Page = keyof typeof loaders
type Navigation = { register(name: string, reconcile: () => void): () => void }
type Shell = ComponentPublicInstance & {
  $pinia: { _s: Map<string, { runMode?: string }> }
}

const disposers = new WeakMap<Element, () => void>()

// The existing router owns authorization, guards and the shell. Only the matched
// route component starts a leaf application, including on full-page payment returns.
export function createConsolePage(page: Page) {
  return {
    name: 'ZeroOnePage-' + page,
    render: () => h('div', { 'data-zero-one-page': page }),
    mounted(this: Shell) {
      const host = this.$el as HTMLElement
      const router = this.$router
      const routeName = this.$route.name
      const pinia = createPinia()
      const auth = useAuthStore(pinia)
      useAppStore(pinia).initFromInjectedConfig()
      auth.hydrateAuthSnapshot(this.$pinia._s.get('auth')?.runMode === 'simple' ? 'simple' : 'standard')
      const route = shallowRef(this.$route)
      const current = new Proxy({} as typeof this.$route, {
        get: (_, key) => Reflect.get(route.value, key),
      })
      const stopRoute = router.afterEach((to, _from, failure) => {
        if (!failure && to.name === routeName) route.value = to
      })
      const navigation = (window as Window & { __ZERO_ONE_NAVIGATION_RECONCILIATION__?: Navigation })
        .__ZERO_ONE_NAVIGATION_RECONCILIATION__
      let active = true
      let unmount: (() => void) | undefined
      let unregister: (() => void) | undefined
      const style = document.createElement('link')
      style.rel = 'stylesheet'
      style.href = new URL(/* @vite-ignore */ './console-pages.css', import.meta.url).href
      document.head.append(style)
      disposers.set(host, () => {
        active = false
        stopRoute()
        unregister?.()
        unmount?.()
        disposePinia(pinia)
        style.remove()
      })

      function preferredLocale() {
        return (localStorage.getItem('sub2api_locale') || document.documentElement.lang).startsWith('zh') ? 'zh' : 'en'
      }

      function syncLocale() {
        const next = preferredLocale()
        if (next !== i18n.global.locale.value) {
          void loadLocaleMessages(next).then(() => {
            if (active && preferredLocale() === next) i18n.global.locale.value = next
          })
        }
      }

      function mount(component: Component) {
        if (!active) return
        const app = createApp({
          render: () => [h(component, { key: route.value.fullPath }), h(Toast)],
        })
        app.use(pinia)
        app.use(i18n)
        app.component('RouterLink', RouterLink)
        app.provide(routerKey, router)
        app.provide(routeLocationKey, current)
        app.mount(host)
        unmount = () => app.unmount()
        unregister = navigation?.register('console-' + page, syncLocale)
      }

      Promise.all([loaders[page](), initI18n()])
        .then(([module]) => mount(module.default))
        .catch(() => {
          if (!active) return
          const retry = document.createElement('button')
          retry.className = 'btn btn-secondary'
          retry.textContent = document.documentElement.lang.startsWith('zh') ? '加载失败，点击重试' : 'Loading failed. Retry'
          retry.onclick = () => window.location.reload()
          host.replaceChildren(retry)
        })
    },
    beforeUnmount(this: Shell) {
      const host = this.$el as HTMLElement
      disposers.get(host)?.()
      disposers.delete(host)
    },
  }
}
