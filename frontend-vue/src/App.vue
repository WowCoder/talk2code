<template>
  <DemoBanner />
  <main class="app-main">
    <router-view />
  </main>
  <SiteFooter v-if="showFooter" :minimal="route.meta.footer === 'minimal'" />
  <ToastContainer />
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useSettingsStore } from '@/stores/settings'
import ToastContainer from '@/components/common/ToastContainer.vue'
import DemoBanner from '@/components/common/DemoBanner.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'

const route = useRoute()
const settingsStore = useSettingsStore()

// 工作台（/detail/:slug）与运营后台都是全屏应用壳，内部面板各自滚动；
// 挂页脚会撑出外层滚动条、把三栏顶出视口，因此按路由隐藏。
const showFooter = computed(
  () => route.meta.footer !== false && !route.meta.admin && !route.meta.requiresAdmin,
)

onMounted(() => {
  // 登录态恢复已前移到 main.ts（initAuth），此处仅应用主题
  settingsStore.applyTheme()
})
</script>
