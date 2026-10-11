<template>
  <div class="registry-page">
    <AuthBrandPanel />

    <div class="registry-page__form">
      <div class="registry-page__form-inner">
        <div class="registry-page__form-header">
          <h2 class="registry-page__form-title">
            {{ tt('registryPage.createAccount') }}
          </h2>
          <span class="registry-page__form-subtitle">
            {{ tt('registryPage.subtitle') }}
          </span>
        </div>

        <div class="registry-page__form-field">
          <span class="registry-page__form-field-label">{{ tt('shared.name') }}</span>

          <InputText
            v-model="formData.name"
            class="registry-page__name-input"
            type="text"
            name="name"
            size="large"
            placeholder="Иван Иванов"
          />
        </div>

        <div class="registry-page__form-field">
          <span class="registry-page__form-field-label">{{ tt('shared.email') }}</span>

          <InputText
            v-model="formData.email"
            class="registry-page__email-input"
            type="text"
            name="email"
            size="large"
            placeholder="you@example.com"
          />
        </div>

        <div class="registry-page__form-field">
          <span class="registry-page__form-field-label">{{ tt('shared.password') }}</span>

          <IconField>
            <Password
              v-model="formData.password"
              class="registry-page__password-input"
              placeholder="**********"
              :feedback="false"
              size="large"
              toggle-mask
              fluid
            />
          </IconField>
        </div>

        <Button
          class="registry-page__submit-button"
          :label="tt('registryPage.createAccount')"
          :loading="isLoading"
          size="large"
          @click="handleAccountCreate"
        />

        <div class="registry-page__footer-link">
          <span>{{ tt('registryPage.haveAccount') }}</span>&nbsp;
          <router-link
            to="/login"
            class="registry-page__footer-link-action"
          >
            {{ tt('shared.signIn') }}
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
import { useAuthStore } from '@/stores/modules/auth';
import router from "@/router";
import AuthBrandPanel from "@/views/auth/components/AuthBrandPanel/index.vue";

defineOptions({ name: 'RegistryPage' });

const toast = useToast();
const authStore = useAuthStore();

const isLoading = ref<boolean>(false);

const formData = reactive({
  name: '',
  email: '',
  password: '',
})

const nameError = computed(() => {
  if (!formData.name) return 'Name is required';

  return '';
});

const emailError = computed(() => {
  if (!formData.email) return 'Email is required';

  return '';
});

const passwordError = computed(() => {
  if (!formData.password) return 'Password is required';
  if (formData.password.length < 6) return 'Password must be at least 6 characters';

  return '';
});

const isValid = computed(() => !nameError.value && !emailError.value && !passwordError.value);

const handleAccountCreate = async () => {
  if (!isValid.value) {
    const errors = []
    if (nameError.value) errors.push(nameError.value)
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
    await authStore.register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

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
