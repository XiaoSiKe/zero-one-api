import { createConsolePage } from './console-pages.js'
import { k as createVNode } from '../cn-provider-shell-v12/vendor-vue-iKpM1E08.js'
import { _ as AppLayout } from '../cn-provider-shell-v12/AppLayout.vue_vue_type_script_setup_true_lang-gmb2csy1.js'
const page = createConsolePage('risk-control')
export default {
  render() {
    return createVNode(AppLayout, null, { default: () => [createVNode(page)] })
  },
}
