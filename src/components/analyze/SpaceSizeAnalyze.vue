<template>
  <div class="space-size-analyze">
    <a-card title="空间图片大小分析">
      <v-chart :option="options" style="height: 320px; max-width: 100%" :loading="loading" />
    </a-card>
  </div>
</template>

<script setup lang="ts">
import VChart from 'vue-echarts'
import 'echarts'
import { computed, ref, watchEffect } from 'vue'
import {
  getSpaceCategoryAnalyzeUsingPost, getSpaceSizeAnalyzeUsingPost
} from '@/api/spaceAnalyzeController.ts'
import { message } from 'ant-design-vue'


interface Props {
  queryAll?: boolean
  queryPublic?: boolean
  spaceId?: number
}

const props = withDefaults(defineProps<Props>(), {
  queryAll: false,
  queryPublic: false,
})

// 图表数据
const dataList = ref<API.SpaceCategoryAnalyzeResponse[]>([])
const loading = ref(true)

/**
 * 加载数据
 */
const fetchData = async () => {
  loading.value = true
  const res = await getSpaceSizeAnalyzeUsingPost({
    queryAll: props.queryAll,
    queryPublic: props.queryPublic,
    spaceId: props.spaceId,
  })
  if (res.data.code === 0) {
    dataList.value = res.data.data ?? []
  } else {
    message.error('获取数据失败，' + res.data.message)
  }
  loading.value = false
}

/**
 * 监听变量，改变时触发数据的重新加载
 */
watchEffect(() => {
  fetchData()
})

const options = computed(() => {
  const pieData = dataList.value.map((item) => ({
    name: item.sizeRange,
    value: item.count,
  })).sort((a, b) => a.value - b.value); // 添加排序功能

  return {
    backgroundColor: '#faf7f7',
    title: {
      text: '图片大小分布',
      left: 'center',
      top: 20,
      textStyle: {
        color: '#121111'
      }
    },
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    visualMap: {
      show: false,
      min: Math.min(...pieData.map(item => item.value)), // 动态计算最小值
      max: Math.max(...pieData.map(item => item.value)), // 动态计算最大值
      inRange: {
        colorLightness: [0.3, 0.6]
      }
    },
    series: [
      {
        name: '图片大小',
        type: 'pie',
        radius: '55%',
        center: ['50%', '50%'],
        data: pieData,
        roseType: 'radius',
        label: {
          color: 'rgba(43,42,42,0.3)'
        },
        labelLine: {
          lineStyle: {
            color: 'rgba(73,72,72,0.3)'
          },
          smooth: 0.2,
          length: 10,
          length2: 20
        },
        itemStyle: {
          color: '#e40c34',
          shadowBlur: 200,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        },
        animationType: 'scale',
        animationEasing: 'elasticOut',
        animationDelay: function (idx) {
          return Math.random() * 200;
        }
      }
    ]
  };
});



</script>

<style scoped></style>
