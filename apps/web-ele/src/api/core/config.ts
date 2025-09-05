import { requestClient } from '#/api/request';

// ===== 参数配置管理接口 (严格按照API文档) =====

/**
 * 配置分页查询
 * GET /system/config/page
 * parameters: ConfigSearchInVO, PageModel
 * response: RPageResultConfigListOutVO
 */
export async function getConfigPageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/config/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 根据配置key查询配置value
 * GET /system/config/getValueByKey
 * parameters: 参数键名
 * response: RString
 */
export async function getValueByKeyApi(configKey: string) {
  return requestClient.get('/system/config/getValueByKey', {
    params: { arg0: configKey }
  });
}

/**
 * 添加配置
 * POST /system/config/save
 * requestBody: ConfigCreateInVO
 * response: RBoolean
 */
export async function saveConfigApi(data: any) {
  return requestClient.post('/system/config/save', data);
}

/**
 * 修改配置
 * POST /system/config/update
 * requestBody: ConfigUpdateInVO
 * response: RBoolean
 */
export async function updateConfigApi(data: any) {
  return requestClient.post('/system/config/update', data);
}

/**
 * 删除配置
 * POST /system/config/delete
 * parameters: arg0 (query, 配置id)
 * response: RBoolean
 */
export async function deleteConfigApi(configId: string) {
  return requestClient.post('/system/config/delete', null, {
    params: { arg0: configId }
  });
}

/**
 * 批量删除配置
 * POST /system/config/deleteBatch
 * requestBody: string[] (配置ID列表)
 * response: RBoolean
 */
export async function deleteBatchConfigApi(configIds: string[]) {
  return requestClient.post('/system/config/deleteBatch', configIds);
}