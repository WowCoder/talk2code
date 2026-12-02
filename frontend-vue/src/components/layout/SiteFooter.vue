<template>
  <footer class="site-footer" :class="{ 'site-footer--minimal': minimal }">
    <div class="site-footer__inner">
      <div v-if="!minimal" class="site-footer__row">
        <p class="site-footer__brand">
          <span class="site-footer__name">Talk2Code</span>
          <span class="site-footer__sep" aria-hidden="true">·</span>
          <span class="site-footer__tagline">用自然语言创造应用</span>
        </p>
        <nav class="site-footer__links" aria-label="站外链接">
          <a href="https://wowcoder.github.io/talk2code/" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://github.com/WowCoder/talk2code/issues" target="_blank" rel="noopener noreferrer">问题反馈</a>
        </nav>
      </div>
      <p class="site-footer__legal">
        <span>© {{ year }} Talk2Code</span>
        <template v-if="icpRecord">
          <span class="site-footer__sep" aria-hidden="true">·</span>
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">{{ icpRecord }}</a>
        </template>
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// minimal：登录/注册这类极简关卡页只保留备案号一行。
// 法规只要求主页标注备案编号，这里是额外的稳妥做法，不显示品牌与外链。
withDefaults(defineProps<{ minimal?: boolean }>(), { minimal: false })

const icpRecord = (import.meta.env.VITE_ICP_RECORD || '').trim()
const year = computed(() => new Date().getFullYear())
</script>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border);
  background: var(--bg);
  padding: 14px 0 16px;
  font-size: 12px;
  line-height: 20px;
}

.site-footer__inner {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
}

.site-footer__row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 24px;
}

.site-footer__brand,
.site-footer__legal {
  margin: 0;
  color: var(--muted);
}

.site-footer__name {
  color: var(--fg);
  font-weight: 500;
}

.site-footer__sep {
  margin: 0 6px;
  color: var(--faint);
}

.site-footer__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}

.site-footer__links a,
.site-footer__legal a {
  color: var(--muted);
  text-decoration: none;
  transition: color 0.15s ease;
}

.site-footer__links a:hover,
.site-footer__legal a:hover {
  color: var(--fg);
}

/* 备案号保持可见下划线，明确可点击 */
.site-footer__legal a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

.site-footer__legal {
  margin-top: 5px;
  text-align: center;
}

/* 极简变体：只剩备案号一行，上下留白压到最小，不抢登录卡片 */
.site-footer--minimal {
  padding: 10px 0 12px;
}

.site-footer--minimal .site-footer__legal {
  margin-top: 0;
}

@media (max-width: 640px) {
  .site-footer__row {
    flex-direction: column;
    align-items: flex-start;
  }

  .site-footer__legal {
    text-align: left;
  }

  /* 极简模式只剩一行，左对齐会显得孤立，居中更稳 */
  .site-footer--minimal .site-footer__legal {
    text-align: center;
  }
}
</style>
