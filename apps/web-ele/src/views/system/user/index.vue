<template>
  <div class="w-full">
    <!-- 头部统计面板 -->
    <div class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="stat in userStatistics"
        :key="stat.key"
        class="bg-white rounded-lg shadow-sm p-6 border border-gray-200"
      >
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div :class="`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`">
              <el-icon :size="24" :class="stat.iconColor">
                <component :is="stat.icon" />
              </el-icon>
            </div>
          </div>
          <div class="ml-4 flex-1">
            <p class="text-sm font-medium text-gray-600">{{ stat.title }}</p>
            <p class="text-2xl font-bold text-gray-900">{{ stat.value }}</p>
            <div class="flex items-center mt-1">
              <span :class="`text-sm ${stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`">
                {{ stat.change }}
              </span>
              <span class="text-sm text-gray-500 ml-1">vs 昨日</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- VxeGrid 用户表格 -->
    <Grid>
      <template #toolbar-actions>
        <el-button type="primary" @click="handleCreate">
          <UserPlus class="mr-1 h-4 w-4" />
          新增用户
        </el-button>
        <el-button type="success" @click="handleImport">
          <Upload class="mr-1 h-4 w-4" />
          批量导入
        </el-button>
        <el-button type="warning" @click="handleExport">
          <Download class="mr-1 h-4 w-4" />
          导出数据
        </el-button>
        <el-button type="info" @click="refreshGrid">
          <RotateCw class="mr-1 h-4 w-4" />
          刷新
        </el-button>
        <el-dropdown
          v-if="selectedRows.length > 0"
          @command="handleBatchOperation"
        >
          <el-button type="danger">
            批量操作 ({{ selectedRows.length }})
            <MoreHorizontal class="ml-1 h-4 w-4" />
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="batchEnable">批量启用</el-dropdown-item>
              <el-dropdown-item command="batchDisable">批量禁用</el-dropdown-item>
              <el-dropdown-item command="batchResetPassword" divided>批量重置密码</el-dropdown-item>
              <el-dropdown-item command="batchDelete" divided>批量删除</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>

      <template #action="{ row }">
        <div class="flex items-center space-x-1">
          <el-button size="small" type="primary" link @click="handleViewDetail(row)">
            查看
          </el-button>
          <el-button
            size="small"
            type="primary"
            link
            :disabled="row.username === 'admin'"
            @click="handleEdit(row)"
          >
            编辑
          </el-button>
          <el-dropdown @command="(command) => handleDropdownCommand(command, row)">
            <el-button size="small" type="primary" link>
              更多
              <MoreHorizontal class="ml-1 h-3 w-3" />
            </el-button>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="resetPassword">重置密码</el-dropdown-item>
                <el-dropdown-item command="assignRole">分配角色</el-dropdown-item>
                <el-dropdown-item command="delete" divided>删除用户</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </template>
    </Grid>

    <!-- 用户编辑对话框 -->
    <UserEditDialog
      v-model:visible="editDialogVisible"
      :user-id="currentUserId"
      @success="refreshGrid"
    />
  </div>
</template>

<script setup lang="ts">
import type { VbenFormProps } from '#/adapter/form';

import { computed, reactive, ref, h } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { RotateCw, UserPlus, Upload, Download, MoreHorizontal } from '@vben/icons';

// 导入API
import {
  getUserPageApi,
  deleteUserApi,
  deleteBatchUserApi,
  resetPasswordApi
} from '#/api/core/user';

// 导入组件
import { useVbenVxeGrid } from '#/adapter/vxe-table';
import UserEditDialog from './components/UserEditDialog.vue';

// 页面数据
const selectedRows = ref<any[]>([]);
const currentUserId = ref('');
const editDialogVisible = ref(false);

// 统计数据
const userStatistics = computed(() => [
  {
    key: 'total',
    title: '总用户数',
    value: Math.floor(Math.random() * 1000),
    icon: 'UserPlus',
    bgColor: 'bg-blue-50',
    iconColor: 'text-blue-600',
    trend: 'up',
    change: '+12%'
  },
  {
    key: 'active', 
    title: '活跃用户',
    value: Math.floor(Math.random() * 800),
    icon: 'UserPlus',
    bgColor: 'bg-green-50',
    iconColor: 'text-green-600',
    trend: 'up',
    change: '+8%'
  },
  {
    key: 'online',
    title: '在线用户',
    value: Math.floor(Math.random() * 100),
    icon: 'UserPlus',
    bgColor: 'bg-orange-50',
    iconColor: 'text-orange-600',
    trend: 'down',
    change: '-5%'
  },
  {
    key: 'newToday',
    title: '今日新增',
    value: Math.floor(Math.random() * 10),
    icon: 'UserPlus',
    bgColor: 'bg-purple-50',
    iconColor: 'text-purple-600',
    trend: 'up',
    change: '+3%'
  }
]);

// VbenForm 表单配置
const formOptions: VbenFormProps = {
  schema: [
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入用户名',
      },
      fieldName: 'username',
      label: '用户名',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入真实姓名',
      },
      fieldName: 'nickName',
      label: '真实姓名',
    },
    {
      component: 'Input',
      componentProps: {
        placeholder: '请输入部门ID',
      },
      fieldName: 'deptId',
      label: '部门',
    },
    {
      component: 'Select',
      componentProps: {
        placeholder: '请选择用户状态',
        options: [
          { label: '正常', value: '0' },
          { label: '禁用', value: '1' },
        ],
      },
      fieldName: 'userStatus',
      label: '用户状态',
    },
  ],
  collapsed: false,
  showCollapseButton: true,
  submitButtonOptions: {
    content: '搜索',
  },
  resetButtonOptions: {
    content: '重置',
  },
  submitOnChange: false,
  submitOnEnter: false,
};

// VxeGrid 表格配置
const gridOptions: any = {
  checkboxConfig: {
    highlight: true,
  },
  columns: [
    { type: 'checkbox', width: 50, fixed: 'left' },
    { type: 'seq', title: '序号', width: 60, fixed: 'left' },
    { field: 'username', title: '用户名', width: 120, fixed: 'left', sortable: true },
    { field: 'nickName', title: '真实姓名', width: 120, sortable: true },
    { field: 'email', title: '邮箱', width: 180 },
    { field: 'phoneNumber', title: '手机号', width: 130 },
    { field: 'deptName', title: '所属部门', width: 150 },
    { 
      field: 'userStatus', 
      title: '状态', 
      width: 100, 
      align: 'center',
      slots: { default: ({ row }) => {
        return h('el-tag', {
          type: row.userStatus === '0' ? 'success' : 'danger',
          size: 'small'
        }, row.userStatus === '0' ? '正常' : '禁用');
      }}
    },
    { 
      field: 'createTime', 
      title: '创建时间', 
      width: 160, 
      sortable: true,
      slots: { default: ({ row }) => {
        if (row.createTime) {
          return new Date(row.createTime).toLocaleString('zh-CN');
        }
        return '-';
      }}
    },
    { title: '操作', width: 200, fixed: 'right', slots: { default: 'action' } },
  ],
  proxyConfig: {
    ajax: {
      query: async ({ page }, formValues) => {
        try {
          const response = await getUserPageApi(formValues, { current: page.currentPage, size: page.pageSize });
          return { records: response.data?.records || [], total: response.data?.total || 0 };
        } catch (error) {
          ElMessage.error('获取用户列表失败');
          return { records: [], total: 0 };
        }
      },
    },
  },
  toolbarConfig: { search: true },
};

// 创建 Grid 组件
const [Grid, gridApi] = useVbenVxeGrid({ formOptions, gridOptions });

// 业务方法
function refreshGrid() { gridApi.reload(); }
function handleCreate() { currentUserId.value = ''; editDialogVisible.value = true; }
function handleEdit(row: any) { currentUserId.value = row.id; editDialogVisible.value = true; }
function handleViewDetail(row: any) { ElMessage.info(`查看用户详情: ${row.username}`); }
function handleImport() { ElMessage.info('导入功能开发中'); }
function handleExport() { ElMessage.info('导出功能开发中'); }

async function handleStatusChange(row: any) {
  try {
    await ElMessageBox.confirm(`确定要${row.userStatus === '0' ? '启用' : '禁用'}用户"${row.nickName || row.username}"吗？`, '状态变更', { type: 'warning' });
    ElMessage.success('状态更新成功');
    refreshGrid();
  } catch (error) {
    row.userStatus = row.userStatus === '0' ? '1' : '0';
    if (error !== 'cancel') ElMessage.error('状态更新失败');
  }
}

async function handleDropdownCommand(command: string, row: any) {
  switch (command) {
    case 'resetPassword': await handleResetPassword(row); break;
    case 'assignRole': ElMessage.info(`分配角色: ${row.username}`); break;
    case 'delete': await handleDelete(row); break;
  }
}

async function handleResetPassword(row: any) {
  try {
    await ElMessageBox.confirm(`确定要重置用户"${row.nickName || row.username}"的密码吗？`, '重置密码', { type: 'warning' });
    await resetPasswordApi({ id: row.id, password: '123456' });
    ElMessage.success('密码重置成功，新密码为：123456');
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('重置密码失败');
  }
}

async function handleDelete(row: any) {
  try {
    await ElMessageBox.confirm(`确定要删除用户"${row.nickName || row.username}"吗？此操作不可撤销！`, '删除用户', { type: 'warning' });
    await deleteUserApi(row.id);
    ElMessage.success('用户删除成功');
    refreshGrid();
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('删除用户失败');
  }
}

async function handleBatchOperation(command: string) {
  if (selectedRows.value.length === 0) {
    ElMessage.warning('请选择要操作的用户');
    return;
  }
  switch (command) {
    case 'batchDelete': await handleBatchDelete(); break;
    default: ElMessage.info('功能开发中'); break;
  }
}

async function handleBatchDelete() {
  try {
    await ElMessageBox.confirm(`确定要删除选中的 ${selectedRows.value.length} 个用户吗？此操作不可撤销！`, '批量删除', { type: 'warning' });
    const userIds = selectedRows.value.map(user => user.id);
    await deleteBatchUserApi(userIds);
    ElMessage.success('批量删除成功');
    selectedRows.value = [];
    refreshGrid();
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('批量删除失败');
  }
}
</script>