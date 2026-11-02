<template>
  <div class="login-view">
    <AuthBrandPanel />

    <div class="login-view__form">
      <div class="login-view__form-inner">
        <div class="login-view__form-header">
          <h2 class="login-view__form-title">
            {{ tt('loginPage.title') }}
          </h2>
          <span class="login-view__form-subtitle">
            {{ tt('loginPage.subtitle') }}
          </span>
        </div>

        <div class="login-view__form-field">
          <span class="login-view__form-field-label">{{ tt('shared.email') }}</span>

          <InputText
            v-model="formData.email"
            class="login-view__email-input"
            type="text"
            name="email"
            size="large"
            placeholder="you@example.com"
          />
        </div>

        <div class="login-view__form-field">
          <div class="login-view__form-field-row">
            <span class="login-view__form-field-label">{{ tt('shared.password') }}</span>

            <!--     TODO: Реализовать тут логику после задачи по восстановлению пароля       -->
            <a class="login-view__form-forgot-password">{{ tt('loginPage.forgotPassword') }}</a>
          </div>

          <IconField>
            <Password
              v-model="formData.password"
              class="login-view__password-input"
              placeholder="**********"
              :feedback="false"
              size="large"
              toggle-mask
              fluid
            />
          </IconField>
        </div>

        <Button
          class="login-view__submit-button"
          :label="tt('shared.signIn')"
          :loading="isLoading"
          size="large"
          @click="handleAccountCreate"
        />

        <div class="login-view__footer-link">
          <span>{{ tt('loginPage.noAccount') }}</span>&nbsp;
          <router-link
            to="/registry"
            class="login-view__footer-link-action"
          >
            {{ tt('shared.create') }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import InputText from 'primevue/inputtext';
import IconField from 'primevue/iconfield';
import Password from 'primevue/password';
import Button from 'primevue/button';
import { computed, reactive, ref } from "vue";
import { useToast } from 'primevue/usetoast';
import router from "@/router";
import { useAuthStore } from '@/stores/modules/auth';
import AuthBrandPanel from "@/views/Auth/components/AuthBrandPanel/index.vue";

defineOptions({ name: 'LoginView' });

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

    await router.push({ name: 'Onboarding' });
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
