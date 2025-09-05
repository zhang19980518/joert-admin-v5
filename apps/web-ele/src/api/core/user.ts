import type { UserInfo } from '@vben/types';

import { requestClient } from '#/api/request';

/**
 * 获取用户信息
 */
export async function getUserInfoApi() {
  return requestClient.get<UserInfo>('/getUserInfo');
}

// ===== 用户管理接口 (严格按照API文档) =====

/**
 * 用户分页查询
 * GET /system/user/page
 * parameters: UserInfoSearchInVO, PageModel
 * response: RPageResultUserInfoListOutVO
 */
export async function getUserPageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/user/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 用户分页查询（Lambda方式）
 * GET /system/user/pageList
 * parameters: UserInfoSearchInVO, PageModel
 * response: RPageResultUserInfoListOutVO
 */
export async function getUserPageListApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/user/pageList', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 根据用户名获取用户信息
 * GET /system/user/getUserInfoByUsername
 * parameters: 用户名
 * response: RUserInfoListOutVO
 */
export async function getUserInfoByUsernameApi(username: string) {
  return requestClient.get('/system/user/getUserInfoByUsername', {
    params: { arg0: username }
  });
}

/**
 * 获取用户岗位列表
 * GET /system/user/getPostListByUserId
 * parameters: 用户ID
 * response: RListString
 */
export async function getPostListByUserIdApi(userId: string) {
  return requestClient.get('/system/user/getPostListByUserId', {
    params: { arg0: userId }
  });
}

/**
 * 获取活动节点信息
 * GET /system/user/getOptionDataByFlowType
 * parameters: 流程审批类型, 搜索关键字
 * response: RListOptionDataListOutVO
 */
export async function getOptionDataByFlowTypeApi(flowType: string, searchKey: string) {
  return requestClient.get('/system/user/getOptionDataByFlowType', {
    params: { arg0: flowType, arg1: searchKey }
  });
}

/**
 * 添加用户
 * POST /system/user/save
 * requestBody: UserInfoCreateInVO
 * response: RBoolean
 */
export async function saveUserApi(data: any) {
  return requestClient.post('/system/user/save', data);
}

/**
 * 修改用户
 * POST /system/user/update
 * requestBody: UserInfoUpdateInVO
 * response: RBoolean
 */
export async function updateUserApi(data: any) {
  return requestClient.post('/system/user/update', data);
}

/**
 * 修改基本信息
 * POST /system/user/updateInfo
 * requestBody: UserInfoUpdateInfoInVO
 * response: RBoolean
 */
export async function updateUserInfoApi(data: any) {
  return requestClient.post('/system/user/updateInfo', data);
}

/**
 * 修改密码
 * POST /system/user/updatePass
 * requestBody: UserUpdatePassInVO
 * response: RBoolean
 */
export async function updatePassApi(data: any) {
  return requestClient.post('/system/user/updatePass', data);
}

/**
 * 重置密码
 * POST /system/user/resetPassword
 * requestBody: UserInfoResetPassInVO
 * response: RBoolean
 */
export async function resetPasswordApi(data: any) {
  return requestClient.post('/system/user/resetPassword', data);
}

/**
 * 保存授权角色
 * POST /system/user/saveAuthRole
 * requestBody: UserInfoRoleOutVO
 * response: RBoolean
 */
export async function saveAuthRoleApi(data: any) {
  return requestClient.post('/system/user/saveAuthRole', data);
}

/**
 * 删除用户
 * POST /system/user/delete
 * parameters: arg0 (query, 用户ID)
 * response: RBoolean
 */
export async function deleteUserApi(userId: string) {
  return requestClient.post('/system/user/delete', null, {
    params: { arg0: userId }
  });
}

/**
 * 批量删除用户
 * POST /system/user/deleteBatch
 * requestBody: string[] (用户ID列表)
 * response: RBoolean
 */
export async function deleteBatchUserApi(userIds: string[]) {
  return requestClient.post('/system/user/deleteBatch', userIds);
}
