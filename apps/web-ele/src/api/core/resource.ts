import { requestClient } from '#/api/request';

// ===== 资源管理接口 (严格按照API文档) =====

/**
 * 获取路由列表
 * GET /system/resource/getRouterList
 * response: RListRouterListOutVO
 */
export async function getRouterListApi() {
  return requestClient.get('/system/resource/getRouterList');
}

/**
 * 获取菜单列表（树形结构）
 * GET /system/resource/getMenuList
 * response: RListResourceListOutVO
 */
export async function getResourceListApi() {
  return requestClient.get('/system/resource/getMenuList');
}

/**
 * 添加资源
 * POST /system/resource/save
 * requestBody: ResourceCreateInVO
 * response: RBoolean
 */
export async function saveResourceApi(data: any) {
  return requestClient.post('/system/resource/save', data);
}

/**
 * 修改资源
 * POST /system/resource/update
 * requestBody: ResourceUpdateInVO
 * response: RBoolean
 */
export async function updateResourceApi(data: any) {
  return requestClient.post('/system/resource/update', data);
}

/**
 * 删除资源
 * POST /system/resource/delete
 * parameters: arg0 (query, id)
 * response: RBoolean
 */
export async function deleteResourceApi(resourceId: string) {
  return requestClient.post('/system/resource/delete', null, {
    params: { arg0: resourceId }
  });
}