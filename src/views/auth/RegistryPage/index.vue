<template>
  <div class="registry-page">
    <div class="registry-page__header">
      <div class="registry-page__header-logo">
        <span>{{ tt('shared.logoName') }}</span>
      </div>
    </div>

    <h1>{{ tt('registryPage.createAccount') }}</h1>
    <span>{{ tt('registryPage.subtitle') }}</span>

    <div class="registry-page__container">
      <div class="registry-page__container-item">
        <span>{{ tt('shared.mail') }}</span>

        <InputText
          v-model="formData.email"
          type="text"
          name="email"
        />
      </div>

      <div class="registry-page__container-item">
        <span>{{ tt('shared.password') }}</span>

        <IconField>
          <Password
            v-model="formData.password"
            placeholder="Введите пароль"
            :feedback="false"
            toggleMask
          />
        </IconField>
      </div>

      <div class="registry-page__container-item">
        <span>{{ tt('registryPage.confirmPassword') }}</span>

        <IconField>
          <Password
            v-model="formData.confirmPassword"
            placeholder="Повторите пароль"
            :feedback="false"
            toggleMask
          />
        </IconField>
      </div>

      <div class="registry-page__container-footer">
        <Button
          :label="tt('shared.signUp')"
          :loading="isLoading"
          @click="handleAccountCreate"
        />
      </div>
    </div>

    <div class="registry-page__footer">
      <span>{{ tt('registryPage.haveAccount') }}</span> <router-link to="/login">{{ tt('shared.signIn') }}</router-link>
    </div>

    <Toast />
  </div>
</template>


<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import Password from 'primevue/password';
import Button from 'primevue/button';
import Toast from 'primevue/toast';
import { computed, reactive, ref } from "vue";
import { useToast } from 'primevue/usetoast';
import { useAuthStore } from '@/stores/modules/auth';
import router from "@/router";

defineOptions({ name: 'RegistryPage' });

const toast = useToast();
const authStore = useAuthStore();

const isLoading = ref<boolean>(false);

const formData = reactive({
  email: '',
  password: '',
  confirmPassword: '',
})

const emailError = computed(() => {
  if (!formData.email) return 'Email is required';

  return '';
});

const passwordError = computed(() => {
  if (!formData.password) return 'Password is required';
  if (formData.password.length < 6) return 'Password must be at least 6 characters';

  return '';
});

const confirmPasswordError = computed(() => {
  if (!formData.confirmPassword) return 'Approve your password';
  if (formData.confirmPassword !== formData.password) return 'Passwords must match';

  return '';
});


const isValid = computed(() => !emailError.value && !passwordError.value && !confirmPasswordError.value);

const handleAccountCreate = async () => {
  if (!isValid.value) {
    const errors = []
    if (emailError.value) errors.push(emailError.value)
    if (passwordError.value) errors.push(passwordError.value)
    if (confirmPasswordError.value) errors.push(confirmPasswordError.value)

    toast.add({
      severity: 'warn',
      summary: 'Заполните форму',
      detail: errors.join('. '),
      life: 5000
    })

    return
  }

  isLoading.value = true;

  try {
    await authStore.register(formData.email, formData.password, formData.email);

    toast.add({
      severity: 'success',
      summary: "Успешно!",
      detail: "Аккаунт создан. Добро пожаловать в DayBudget!",
      life: 3000,
    })

    router.push('/dashboard');
  } catch (error) {
    const errorMessage = error instanceof Error
      ? error.message
      : "Не удалось зарегистрироваться";

    toast.add({
      severity: 'error',
      summary: "Ошибка",
      detail: errorMessage,
      life: 5000,
    })
  } finally {
    isLoading.value = false;
  }
};

</script>

<style lang="scss" src="./styles.scss" />
