import { requestClient } from '#/api/request';

// ===== 角色管理接口 (严格按照API文档) =====

/**
 * 角色分页查询
 * GET /system/role/page
 * parameters: RoleSearchInVO, PageModel
 * response: RPageResultRoleListOutVO
 */
export async function getRolePageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/role/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 获取角色列表
 * GET /system/role/list
 * response: RListRoleListOutVO
 */
export async function getRoleListApi() {
  return requestClient.get('/system/role/list');
}

/**
 * 添加角色
 * POST /system/role/save
 * requestBody: RoleCreateInVO
 * response: RBoolean
 */
export async function saveRoleApi(data: any) {
  return requestClient.post('/system/role/save', data);
}

/**
 * 修改角色
 * POST /system/role/update
 * requestBody: RoleUpdateInVO
 * response: RBoolean
 */
export async function updateRoleApi(data: any) {
  return requestClient.post('/system/role/update', data);
}

/**
 * 保存授权权限
 * POST /system/role/saveAuthResource
 * requestBody: RoleResourceInVO
 * response: RBoolean
 */
export async function saveAuthResourceApi(data: any) {
  return requestClient.post('/system/role/saveAuthResource', data);
}

/**
 * 删除角色
 * POST /system/role/delete
 * parameters: arg0 (query, 角色id)
 * response: RBoolean
 */
export async function deleteRoleApi(roleId: string) {
  return requestClient.post('/system/role/delete', null, {
    params: { arg0: roleId }
  });
}

/**
 * 批量删除角色
 * POST /system/role/deleteBatch
 * requestBody: string[] (角色ID列表)
 * response: RBoolean
 */
export async function deleteBatchRoleApi(roleIds: string[]) {
  return requestClient.post('/system/role/deleteBatch', roleIds);
}