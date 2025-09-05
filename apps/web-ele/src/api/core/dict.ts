import { requestClient } from '#/api/request';

// ===== 字典类型管理接口 (严格按照API文档) =====

/**
 * 字典类型分页查询
 * GET /system/dict-type/page
 * parameters: DictTypeSearchInVO, PageModel
 * response: RPageResultDictTypeListOutVO
 */
export async function getDictTypePageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/dict-type/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 添加字典类型
 * POST /system/dict-type/save
 * requestBody: DictTypeCreateInVO
 * response: RBoolean
 */
export async function saveDictTypeApi(data: any) {
  return requestClient.post('/system/dict-type/save', data);
}

/**
 * 修改字典类型
 * POST /system/dict-type/update
 * requestBody: DictTypeUpdateInVO
 * response: RBoolean
 */
export async function updateDictTypeApi(data: any) {
  return requestClient.post('/system/dict-type/update', data);
}

/**
 * 删除字典类型
 * POST /system/dict-type/delete
 * parameters: arg0 (query, id)
 * response: RBoolean
 */
export async function deleteDictTypeApi(dictTypeId: string) {
  return requestClient.post('/system/dict-type/delete', null, {
    params: { arg0: dictTypeId }
  });
}

// ===== 字典数据管理接口 =====

/**
 * 字典数据分页查询
 * GET /system/dict-data/page
 * parameters: DictDataSearchInVO, PageModel
 * response: RPageResultDictDataListOutVO
 */
export async function getDictDataPageApi(searchParams: any, pageParams: any) {
  return requestClient.get('/system/dict-data/page', {
    params: { arg0: searchParams, arg1: pageParams }
  });
}

/**
 * 根据类型查询字典项（tree数据）
 * GET /system/dict-data/getDictDataTreeListByDictType
 * parameters: 字典类型
 * response: RListDictDataTreeSelOutVO
 */
export async function getDictDataTreeListByDictTypeApi(dictType: string) {
  return requestClient.get('/system/dict-data/getDictDataTreeListByDictType', {
    params: { arg0: dictType }
  });
}

/**
 * 根据类型查询字典项
 * GET /system/dict-data/getDictDataListByDictType
 * parameters: 字典类型
 * response: RListDictDataSelOutVO
 */
export async function getDictDataListByDictTypeApi(dictType: string) {
  return requestClient.get('/system/dict-data/getDictDataListByDictType', {
    params: { arg0: dictType }
  });
}

/**
 * 添加字典数据
 * POST /system/dict-data/save
 * requestBody: DictDataCreateInVO
 * response: RBoolean
 */
export async function saveDictDataApi(data: any) {
  return requestClient.post('/system/dict-data/save', data);
}

/**
 * 修改字典数据
 * POST /system/dict-data/update
 * requestBody: DictDataUpdateInVO
 * response: RBoolean
 */
export async function updateDictDataApi(data: any) {
  return requestClient.post('/system/dict-data/update', data);
}

/**
 * 删除字典数据
 * POST /system/dict-data/delete
 * parameters: arg0 (query, id)
 * response: RBoolean
 */
export async function deleteDictDataApi(dictDataId: string) {
  return requestClient.post('/system/dict-data/delete', null, {
    params: { arg0: dictDataId }
  });
}