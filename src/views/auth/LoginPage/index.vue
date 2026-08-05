<template>
  <div class="login-page">
    <div class="login-page__header">
      <div class="login-page__header-logo">
        <span>{{ tt('shared.logoName') }}</span>
      </div>
    </div>

    <h1>{{ tt('loginPage.logInToAccount') }}</h1>
    <span>{{ tt('loginPage.subtitle') }}</span>

    <div class="login-page__container">
      <div class="login-page__container-item">
        <span>{{ tt('shared.mail') }}</span>

        <InputText
          v-model="formData.email"
          type="text"
          name="email"
        />
      </div>

      <div class="login-page__container-item">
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

      <div class="login-page__container-footer">
        <Button
          :label="tt('shared.signIn')"
          :loading="isLoading"
          @click="handleAccountCreate"
        />
      </div>
    </div>

    <div class="login-page__footer">
      <span>{{ tt('loginPage.noAccount') }}</span> <router-link to="/registry">{{ tt('shared.signUp') }}</router-link>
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
import router from "@/router";
import { useAuthStore } from '@/stores/modules/auth';

defineOptions({ name: 'LoginPage' });

const toast = useToast();
const authStore = useAuthStore();

const isLoading = ref<boolean>(false);

const formData = reactive({
  email: '',
  password: '',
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

const isValid = computed(() => !emailError.value && !passwordError.value);

const handleAccountCreate = async () => {
  if (!isValid.value) {
    const errors = []
    if (emailError.value) errors.push(emailError.value)
    if (passwordError.value) errors.push(passwordError.value)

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
    await authStore.login(formData.email, formData.password)

    toast.add({
      severity: 'success',
      summary: "Успешно!",
      detail: "Вход выполнен. Добро пожаловать в DayBudget!",
      life: 3000,
    })

    router.push('/dashboard');
  } catch (error) {
    const errorMessage = error instanceof Error
      ? error.message
      : "Не удалось войти";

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
