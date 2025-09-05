import { requestClient } from '#/api/request';

// ===== 岗位管理接口 (严格按照API文档) =====

/**
 * 岗位分页查询
 * GET /system/post/page
 * parameters: PostSearchInVO, PageModel
 * response: RPageResultPostListOutVO
 */
export async function getPostPageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/post/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 获取岗位列表
 * GET /system/post/list
 * response: RListPostListOutVO
 */
export async function getPostListApi() {
  return requestClient.get('/system/post/list');
}

/**
 * 添加岗位
 * POST /system/post/save
 * requestBody: PostCreateInVO
 * response: RBoolean
 */
export async function savePostApi(data: any) {
  return requestClient.post('/system/post/save', data);
}

/**
 * 修改岗位
 * POST /system/post/update
 * requestBody: PostUpdateInVO
 * response: RBoolean
 */
export async function updatePostApi(data: any) {
  return requestClient.post('/system/post/update', data);
}

/**
 * 删除岗位
 * POST /system/post/delete
 * parameters: arg0 (query, id)
 * response: RBoolean
 */
export async function deletePostApi(postId: string) {
  return requestClient.post('/system/post/delete', null, {
    params: { arg0: postId }
  });
}

/**
 * 批量删除岗位
 * POST /system/post/deleteBatch
 * requestBody: string[] (岗位ID列表)
 * response: RBoolean
 */
export async function deleteBatchPostApi(postIds: string[]) {
  return requestClient.post('/system/post/deleteBatch', postIds);
}