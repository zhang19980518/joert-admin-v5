import { requestClient } from '#/api/request';

// ===== 日志管理接口 (严格按照API文档) =====

/**
 * 日志分页查询
 * GET /system/log/page
 * parameters: LogSearchInVO, PageModel
 * response: RPageResultLogListOutVO
 */
export async function getLogPageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/log/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}