<template>
  <div class="w-full">
    <!-- 资源管理表格 -->
    <Grid>
      <template #toolbar-actions>
        <el-button type="primary" @click="handleCreate">
          新增资源
        </el-button>
        <el-button type="success" @click="handleRefresh">
          <RotateCw class="mr-1 h-4 w-4" />
          刷新
        </el-button>
        <el-button type="warning" @click="handleExport">
          导出数据
        </el-button>
      </template>

      <template #action="{ row }">
        <div class="flex items-center space-x-1">
          <el-button size="small" type="primary" link @click="handleEdit(row)">
            编辑
          </el-button>
          <el-button size="small" type="danger" link @click="handleDelete(row)">
            删除
          </el-button>
        </div>
      </template>
    </Grid>

    <!-- 资源编辑对话框 -->
    <ResourceEditDialog
      v-model:visible="editDialogVisible"
      :resource-id="currentResourceId"
      :resource-data="currentResourceData"
      @success="refreshGrid"
    />
  </div>
</template>

<script setup lang="ts">
import type { VbenFormProps } from '#/adapter/form';

import { reactive, ref, h, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { RotateCw } from '@vben/icons';

// 导入API
import {
  getResourceListApi,
  saveResourceApi,
  updateResourceApi,
  deleteResourceApi
} from '#/api/core/resource';

// 导入组件
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import ResourceEditDialog from './components/ResourceEditDialog.vue';

// 页面数据
const currentResourceId = ref('');
const currentResourceData = ref(null); // 新增当前编辑的行数据
const editDialogVisible = ref(false);

// VbenForm 资源搜索表单配置
const formOptions: VbenFormProps = {
  schema: [
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入资源名称',
      },
      fieldName: 'resourceName',
      label: '资源名称',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入路由路径',
      },
      fieldName: 'resourcePath',
      label: '路由路径',
    },
    {
      component: 'Select',
      componentProps: {
        placeholder: '请选择资源类型',
        options: [
          { label: '目录', value: '1' },
          { label: '菜单', value: '2' },
          { label: '按钮', value: '3' },
        ],
      },
      fieldName: 'resourceType',
      label: '资源类型',
    },
    {
      component: 'Select',
      componentProps: {
        placeholder: '请选择状态',
        options: [
          { label: '启用', value: '1' },
          { label: '禁用', value: '0' },
        ],
      },
      fieldName: 'status',
      label: '状态',
    },
  ],
  collapsed: false, // 默认展开搜索条件
  showCollapseButton: false, // 隐藏折叠按钮
  submitButtonOptions: {
    content: '搜索',
  },
  resetButtonOptions: {
    content: '重置',
  },
  submitOnChange: false,
  submitOnEnter: false,
};

// VxeGrid 资源表格配置
const gridOptions: any = {
  treeConfig: {
    childrenField: 'children',
    expandAll: true,
    accordion: false,
  },
  pagerConfig: {
    enabled: false
  },
  columns: [
    { type: 'seq', title: '序号', width: 60, fixed: 'left' },
    {
      field: 'title',
      title: '资源名称',
      width: 200,
      fixed: 'left',
      treeNode: true,
    },
    { field: 'routePath', title: '路由路径', width: 200 },
    { field: 'componentPath', title: '组件路径', width: 250 },
    {
      field: 'type',
      title: '资源类型',
      width: 100,
      slots: { default: ({ row }: { row: any }) => {
        const typeMap = { 
          '1': '目录', 
          '2': '菜单', 
          '3': '按钮' 
        };
        const colorMap = { '1': 'primary', '2': 'success', '3': 'warning' };
        return h('el-tag', { 
          type: colorMap[row.type as keyof typeof colorMap] || 'info', 
          size: 'small' 
        }, typeMap[row.type as keyof typeof typeMap] || row.type);
      }}
    },
    { field: 'menuIcon', title: '资源图标', width: 120 },
    { field: 'resSort', title: '排序', width: 80, align: 'center' },
    {
      field: 'resStatus',
      title: '状态',
      width: 100,
      align: 'center',
      slots: { default: ({ row }: { row: any }) => {
        return h('el-tag', {
          type: row.resStatus === '0' ? 'success' : 'danger',
          size: 'small'
        }, row.resStatus === '0' ? '启用' : '禁用');
      }}
    },
    { 
      field: 'createDate', 
      title: '创建时间', 
      width: 160,
      slots: { default: ({ row }: { row: any }) => {
        if (row.createDate) {
          return new Date(row.createDate).toLocaleString('zh-CN');
        }
        return '-';
      }}
    },
    { title: '操作', width: 150, fixed: 'right', slots: { default: 'action' } },
  ],
  proxyConfig: {
    ajax: {
      query: async (params: any, formValues: any) => {
        try {
          console.log('查询参数:', { params, formValues });
          const response = await getResourceListApi();
          console.log('接口返回原始数据:', response);
          
          let resources = [];
          
          // 检查response结构
          if (response && response.data) {
            resources = response.data;
          } else if (response && Array.isArray(response)) {
            resources = response;
          } else {
            console.warn('意外的响应结构:', response);
            resources = [];
          }
          
          console.log('提取的resources数据:', resources);
          console.log('resources类型:', typeof resources, Array.isArray(resources));
          console.log('第一条数据示例:', resources[0]);
          
          // 递归过滤树形数据
          const filterTreeData = (data: any, formValues: any): any => {
            if (!Array.isArray(data)) return [];
            
            return data.filter(item => {
              let match = true;
              
              if (formValues?.resourceName) {
                match = match && item.title?.includes(formValues.resourceName);
              }
              if (formValues?.resourcePath) {
                match = match && (item.routePath?.includes(formValues.resourcePath) || item.componentPath?.includes(formValues.resourcePath));
              }
              if (formValues?.resourceType) {
                match = match && item.type === formValues.resourceType;
              }
              if (formValues?.status) {
                const statusValue = formValues.status === '1' ? '0' : '1'; // 0表示启用，1表示禁用
                match = match && item.resStatus === statusValue;
              }
              
              // 如果当前节点匹配，保留其所有子节点
              if (match) {
                return true;
              }
              
              // 如果当前节点不匹配，检查子节点是否匹配
              if (item.children && item.children.length > 0) {
                const filteredChildren = filterTreeData(item.children, formValues);
                if (filteredChildren.length > 0) {
                  item.children = filteredChildren;
                  return true;
                }
              }
              
              return false;
            });
          };
          
          // 如果有搜索条件，进行过滤
          if (formValues && Object.keys(formValues).some(key => formValues[key])) {
            console.log('有搜索条件，进行过滤:', formValues);
            resources = filterTreeData(resources, formValues);
          } else {
            console.log('无搜索条件，直接返回原始数据');
          }
          
          console.log('最终返回给表格的数据:', resources);
          console.log('数据总数:', resources.length);
          
          return {
            records: resources,
            total: resources.length,
          };
        } catch (error) {
          console.error('获取资源列表失败:', error);
          ElMessage.error('获取资源列表失败');
          return { records: [], total: 0 };
        }
      },
    },
  },
  // 移除工具栏搜索图标
  // toolbarConfig: { search: true },
};

// 创建 Grid 组件
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

// 业务方法
function refreshGrid() {
  gridApi.reload();
}

function handleRefresh() {
  refreshGrid();
  ElMessage.success('刷新成功');
}

function handleCreate() {
  currentResourceId.value = '';
  currentResourceData.value = null; // 清空行数据
  editDialogVisible.value = true;
}

function handleEdit(row: any) {
  currentResourceId.value = row.id;
  currentResourceData.value = row; // 保存当前行数据
  editDialogVisible.value = true;
}

async function handleDelete(row: any) {
  try {
    await ElMessageBox.confirm(
      `确定要删除资源“${row.title}”吗？此操作不可撤销！`,
      '删除资源',
      { type: 'warning' }
    );
    
    await deleteResourceApi(row.id);
    ElMessage.success('资源删除成功');
    refreshGrid();
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除资源失败');
    }
  }
}

async function handleStatusChange(row: any) {
  try {
    const action = row.resStatus === '0' ? '禁用' : '启用';
    await ElMessageBox.confirm(
      `确定要${action}资源“${row.title}”吗？`,
      '状态变更',
      { type: 'warning' }
    );
    
    const newStatus = row.resStatus === '0' ? '1' : '0';
    await updateResourceApi({ ...row, resStatus: newStatus });
    ElMessage.success('状态更新成功');
    refreshGrid();
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('状态更新失败');
    }
  }
}

function handleExport() {
  ElMessage.info('导出功能开发中');
}

// 初始化
onMounted(() => {
  refreshGrid();
});
</script>

<style scoped>
.w-full {
  width: 100%;
}
</style>