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
  saveUserApi,
  updateUserApi,
  getUserInfoByUsernameApi
} from '#/api/core/user';

import { useVbenForm } from '#/adapter/form';
import { useVbenModal } from '@vben/common-ui';

interface Props {
  visible: boolean;
  userId?: string;
}

const props = withDefaults(defineProps<Props>(), {
  visible: false,
  userId: '',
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
      placeholder: '请输入用户名',
    },
    fieldName: 'username',
    label: '用户名',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入密码',
      type: 'password',
    },
    fieldName: 'password',
    label: '密码',
    // 只在新增时显示
    dependencies: {
      triggerFields: [],
      show: () => !props.userId,
    },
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
    component: 'Select',
    componentProps: {
      placeholder: '请选择用户类型',
      options: [
        { label: '管理员', value: '0' },
        { label: '普通用户', value: '1' },
      ],
    },
    fieldName: 'userType',
    label: '用户类型',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入邮箱地址',
      type: 'email',
    },
    fieldName: 'email',
    label: '邮箱',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入手机号码',
    },
    fieldName: 'phoneNumber',
    label: '手机号',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '男', value: '0' },
        { label: '女', value: '1' },
      ],
    },
    fieldName: 'sex',
    label: '性别',
  },
  {
    component: 'RadioGroup',
    componentProps: {
      options: [
        { label: '正常', value: '0' },
        { label: '禁用', value: '1' },
      ],
    },
    fieldName: 'userStatus',
    label: '用户状态',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入部门ID',
    },
    fieldName: 'deptId',
    label: '所属部门',
  },
  {
    component: 'Input',
    componentProps: {
      placeholder: '请输入头像路径或上传头像',
    },
    fieldName: 'avatarPath',
    label: '头像路径',
  },
];

// 创建 VbenForm 实例
const [Form, { setValues, getValues, validate, resetForm }] = useVbenForm({
  schema: formSchema,
});

const dialogTitle = computed(() => {
  return props.userId ? '编辑用户' : '新增用户';
});

const [Modal, modalApi] = useVbenModal({
  onOpenChange: (isOpen: boolean) => {
    emit('update:visible', isOpen);
    if (isOpen) {
      if (props.userId) {
        loadUserDetail();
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

async function loadUserDetail() {
  try {
    // TODO: 根据ID获取用户详情
    // const response = await getUserDetailApi(props.userId);
    // setValues(response.data);
  } catch (error) {
    ElMessage.error('加载用户详情失败');
  }
}

function resetFormData() {
  setValues({
    id: '',
    username: '',
    password: '',
    nickName: '',
    userType: '1',
    email: '',
    phoneNumber: '',
    sex: '0',
    avatarPath: '',
    userStatus: '0',
    deptId: '',
  });
}

async function submitForm() {
  try {
    await validate();
    await handleSubmit();
    return true;
  } catch (error) {
    console.error('表单验证失败:', error);
    return false;
  }
}

async function handleSubmit() {
  try {
    loading.value = true;
    
    const formData = await getValues();
    
    if (props.userId) {
      await updateUserApi({ ...formData, id: props.userId });
      ElMessage.success('用户更新成功');
    } else {
      await saveUserApi(formData);
      ElMessage.success('用户创建成功');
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
}
</script>