// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import {
  InjectionKey,
  LayoutMode,
  NolebaseEnhancedReadabilitiesMenu,
  NolebaseEnhancedReadabilitiesScreenMenu,
  SpotlightStyle,
  type Options,
} from '@nolebase/vitepress-plugin-enhanced-readabilities/client'
import '@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css'
import './custom.css'
import '@free-fonts/lxgw-wenkai/lxgw-wenkai.css'
import '@fontsource-variable/jetbrains-mono'

// 自定义组件
import TypeWriter from './components/TypeWriter.vue'
import ScrollReveal from './components/ScrollReveal.vue'
import GradientText from './components/GradientText.vue'
import GlowCard from './components/GlowCard.vue'
import FriendCard from './components/FriendCard.vue'
import FontToggle from './components/FontToggle.vue'
import GlowFollower from './components/GlowFollower.vue'
import GenerateProxyConfig from './components/Generator/GenerateProxyConfig.vue'

// 交互动画组件
import CursorGlow from './components/CursorGlow.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import MagneticButton from './components/MagneticButton.vue'
import FloatingIcons from './components/FloatingIcons.vue'
import ClickEffect from './components/ClickEffect.vue'
import { useCopyMarkdown } from './composables/copyMarkdown'

export default {
  extends: DefaultTheme,
  setup() {
    useCopyMarkdown()
  },
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // 在 layout 顶部添加全局组件
      'layout-top': () => [
        h(ScrollProgress),
        h(CursorGlow),
        h(ClickEffect),
        h(FloatingIcons),
        h(GlowFollower),
        h(FontToggle)
      ],
      // 导航栏与移动端屏幕接入 阅读增强菜单（书图标）
      'nav-bar-content-after': () => h(NolebaseEnhancedReadabilitiesMenu),
      'nav-screen-content-after': () => h(NolebaseEnhancedReadabilitiesScreenMenu),
    })
  },
  enhanceApp({ app, router, siteData }) {
    // 注册全局组件
    app.component('TypeWriter', TypeWriter)
    app.component('ScrollReveal', ScrollReveal)
    app.component('GradientText', GradientText)
    app.component('GlowCard', GlowCard)
    app.component('FriendCard', FriendCard)
    app.component('MagneticButton', MagneticButton)
    app.component('FontToggle', FontToggle)
    app.component('GlowFollower', GlowFollower)
    app.component('GenerateProxyConfig', GenerateProxyConfig)
    // 阅读增强菜单默认选项：布局切换-双宽度可调、聚光灯-开启、样式-侧边
    app.provide<Options>(InjectionKey, {
      layoutSwitch: {
        defaultMode: LayoutMode.BothWidthAdjustable,
      },
      spotlight: {
        defaultToggle: true,
        defaultStyle: SpotlightStyle.Aside,
      },
    })
  }
} satisfies Theme
