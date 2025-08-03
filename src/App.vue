
<template>
  <a-config-provider
    :locale="currentLocale"
    :getPopupContainer="getPopupContainer"
  >
    <div id="app">
      <BasicLayout />
    </div>
  </a-config-provider>
</template>

<script setup lang="ts">


import BasicLayout from '@/layouts/BasicLayout.vue'

// 已在权限控制中获取
// import { healthUsingGet } from '@/api/mainController.ts'
// import { useLoginUserStore } from '@/stores/useLoginUserStore.ts'

import { ref } from 'vue'
import zhCN from 'ant-design-vue/es/locale/zh_CN'
import dayjs from 'dayjs'
import enUS from 'ant-design-vue/es/locale/en_US'
import { healthUsingGet } from '@/api/mainController.ts'

// 国际化配置
const currentLocale = ref(zhCN) // 中文zhCN，英文为enUS
dayjs.locale('zh-cn') // 默认中文
// 切换语言的方法
const changeLocale = (lang: 'zh' | 'en') => {
  currentLocale.value = lang === 'zh' ? zhCN : enUS
  dayjs.locale(lang === 'zh' ? 'zh-cn' : 'en')
}
// 获取弹出层的容器
const getPopupContainer = (el: HTMLElement, dialogContext?: any) => {
  if (dialogContext) {
    return dialogContext.getDialogWrap()
  }
  return document.body
}

// 已在权限控制中获取
// const loginUserStore = useLoginUserStore()
// loginUserStore.fetchLoginUser()
//
// healthUsingGet().then((response) => {
//   console.log(response)
// })


</script>

<style scoped>

</style>
