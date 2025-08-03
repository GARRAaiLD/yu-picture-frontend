import { generateService } from '@umijs/openapi'

/**
 * 根据接口文档自动获取请求代码
 */
generateService({
  requestLibPath: "import request from '@/request'",
  schemaPath: 'http://localhost:8123/api/v2/api-docs', //请求的接口问档地址
  serversPath: './src', //生成在哪个目录下
})
