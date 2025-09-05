<template>
  <Modal
    :title="dialogTitle"
    :close-on-click-modal="false"
    @confirm="submitForm"
    @cancel="handleClose"
  >
    <!-- 使用VbenForm组件 -->
    <Form />
  </Modal>
</template>

<script setup lang="ts">
import type { VbenFormProps } from '#/adapter/form';

import { computed, ref, watch } from 'vue';
import { ElMessage } from 'element-plus';

import {
  saveResourceApi,
  updateResourceApi
} from '#/api/core/resource';

import { useVbenForm, z } from '#/adapter/form';
import { useVbenModal } from '@vben/common-ui';

interface Props {
  visible: boolean;
  resourceId?: string;
  resourceData?: any; // 新增行数据属性
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  resourceId: '',
  resourceData: null,
});

const emit = defineEmits<{
  'update:visible': [value: boolean];
  'success': [];
}>();

const loading = ref(false);

// VbenForm 配置
const formSchema: VbenFormProps['schema'] = [
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入资源名称',
    },
    fieldName: 'title',
    label: '资源名称',
    defaultValue: '',
    rules: z.string().min(1, { message: '请输入资源名称' }),
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入组件名称',
    },
    fieldName: 'componentName',
    label: '组件名称',
    defaultValue: '',
    rules: z.string().min(1, { message: '请输入组件名称' }),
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
    fieldName: 'type',
    label: '资源类型',
    defaultValue: '2',
    rules: z.string().min(1, { message: '请选择资源类型' }),
  },
  {
    component: 'Select',
    componentProps: {
      placeholder: '请选择父级资源',
      options: [
        { label: '根节点', value: '0' },
        { label: '首页', value: '1' },
        { label: '系统管理', value: '3' },
      ],
      clearable: true,
    },
    fieldName: 'parentId',
    label: '父级资源',
    defaultValue: '0',
    rules: z.string().min(1, { message: '请选择父级资源' }),
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入路由路径',
    },
    fieldName: 'routePath',
    label: '路由路径',
    defaultValue: '',
    rules: z.string().min(1, { message: '请输入路由路径' }),
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入组件路径',
    },
    fieldName: 'componentPath',
    label: '组件路径',
    defaultValue: '',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入图标名称',
    },
    fieldName: 'menuIcon',
    label: '资源图标',
    defaultValue: '',
  },
  {
    component: 'InputNumber',
    componentProps: {
      min: 0,
      max: 9999,
      style: { width: '100%' },
    },
    fieldName: 'resSort',
    label: '排序',
    defaultValue: 0,
    rules: z.number().min(0, { message: '排序值不能小于0' }),
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '启用', value: '0' },
        { label: '禁用', value: '1' },
      ],
    },
    fieldName: 'resStatus',
    label: '状态',
    defaultValue: '0',
    rules: z.string().min(1, { message: '请选择状态' }),
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入权限标识，如：user:list',
    },
    fieldName: 'permission',
    label: '权限标识',
    defaultValue: '',
    rules: z.string().min(1, { message: '请输入权限标识' })
      .regex(/^[a-zA-Z0-9:_-]+$/, { message: '权限标识只能包含字母、数字、冒号、下划线和连字符' }),
  },
];

// 创建 VbenForm 实例
const [Form, { setValues, getValues, validate, resetForm }] = useVbenForm({
  schema: formSchema,
});

const dialogTitle = computed(() => {
  return props.resourceId ? '编辑资源' : '新增资源';
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: (isOpen: boolean) => {
    emit('update:visible', isOpen);
    if (isOpen) {
      if (props.resourceId) {
        loadResourceDetail();
      } else {
        resetFormData();
      }
    }
  },
  onConfirm: async () => {
    await submitForm();
  },
  onCancel: () => {
    handleClose();
  },
});

watch(
  () => props.visible,
  (visible) => {
    modalApi.setState({ isOpen: visible });
  }
);

async function loadResourceDetail() {
  try {
    if (props.resourceData) {
      // 使用传递的行数据直接赋值
      setValues({
        id: props.resourceData.id || '',
        title: props.resourceData.title || '',
        componentName: props.resourceData.componentName || '',
        type: props.resourceData.type || '2',
        parentId: props.resourceData.parentId || '0',
        routePath: props.resourceData.routePath || '',
        componentPath: props.resourceData.componentPath || '',
        menuIcon: props.resourceData.menuIcon || '',
        resSort: props.resourceData.resSort || 0,
        resStatus: props.resourceData.resStatus || '0',
        permission: props.resourceData.permission || '',
      });
    }
  } catch (error) {
    ElMessage.error('加载资源详情失败');
  }
}

function resetFormData() {
  setValues({
    id: '',
    title: '',
    componentName: '',
    type: '2',
    parentId: '0',
    routePath: '',
    componentPath: '',
    menuIcon: '',
    resSort: 0,
    resStatus: '0',
    permission: '',
  });
}

async function submitForm() {
  try {
    await validate();
    await handleSubmit();
    return true; // 返回true表示成功，会关闭对话框
  } catch (error) {
    console.error('表单验证失败:', error);
    return false; // 返回false表示失败，不会关闭对话框
  }
}

async function handleSubmit() {
  try {
    loading.value = true;

    const formData = await getValues();

    if (props.resourceId) {
      await updateResourceApi({ ...formData, id: props.resourceId });
      ElMessage.success('资源更新成功');
    } else {
      await saveResourceApi(formData);
      ElMessage.success('资源创建成功');
    }

    emit('success');
    handleClose();
  } catch (error) {
    console.error('提交失败:', error);
    ElMessage.error('操作失败');
  } finally {
    loading.value = false;
  }
}

function handleClose() {
  emit('update:visible', false);
  modalApi.setState({ isOpen: false });
  // 清空表单数据
  resetFormData();
}
</script>
