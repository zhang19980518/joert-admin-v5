import { requestClient } from '#/api/request';

// ===== 部门管理接口 (严格按照API文档) =====

/**
 * 获取部门树列表
 * GET /system/dept/getDeptTreeList
 * parameters: DeptSearchInVO
 * response: RListDeptListOutVO
 */
export async function getDeptTreeListApi(searchParams: any) {
  return requestClient.get('/system/dept/getDeptTreeList', {
    params: { arg0: searchParams }
  });
}

/**
 * 添加部门
 * POST /system/dept/save
 * requestBody: DeptCreateInVO
 * response: RBoolean
 */
export async function saveDeptApi(data: any) {
  return requestClient.post('/system/dept/save', data);
}

/**
 * 修改部门
 * POST /system/dept/update
 * requestBody: DeptUpdateInVO
 * response: RBoolean
 */
export async function updateDeptApi(data: any) {
  return requestClient.post('/system/dept/update', data);
}

/**
 * 删除部门
 * POST /system/dept/delete
 * parameters: arg0 (query, 部门ID)
 * response: RBoolean
 */
export async function deleteDeptApi(deptId: string) {
  return requestClient.post('/system/dept/delete', null, {
    params: { arg0: deptId }
  });
}