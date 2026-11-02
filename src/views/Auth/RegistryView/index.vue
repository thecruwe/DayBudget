<template>
  <div class="registry-view">
    <AuthBrandPanel />

    <div class="registry-view__form">
      <div class="registry-view__form-inner">
        <div class="registry-view__form-header">
          <h2 class="registry-view__form-title">
            {{ tt('registryPage.createAccount') }}
          </h2>
          <span class="registry-view__form-subtitle">
            {{ tt('registryPage.subtitle') }}
          </span>
        </div>

        <div class="registry-view__form-field">
          <span class="registry-view__form-field-label">{{ tt('shared.name') }}</span>

          <InputText
            v-model="formData.name"
            class="registry-view__name-input"
            type="text"
            name="name"
            size="large"
            placeholder="Иван Иванов"
          />
        </div>

        <div class="registry-view__form-field">
          <span class="registry-view__form-field-label">{{ tt('shared.email') }}</span>

          <InputText
            v-model="formData.email"
            class="registry-view__email-input"
            type="text"
            name="email"
            size="large"
            placeholder="you@example.com"
          />
        </div>

        <div class="registry-view__form-field">
          <span class="registry-view__form-field-label">{{ tt('shared.password') }}</span>

          <IconField>
            <Password
              v-model="formData.password"
              class="registry-view__password-input"
              placeholder="**********"
              :feedback="false"
              size="large"
              toggle-mask
              fluid
            />
          </IconField>
        </div>

        <Button
          class="registry-view__submit-button"
          :label="tt('registryPage.createAccount')"
          :loading="isLoading"
          size="large"
          @click="handleAccountCreate"
        />

        <div class="registry-view__footer-link">
          <span>{{ tt('registryPage.haveAccount') }}</span>&nbsp;
          <router-link
            to="/login"
            class="registry-view__footer-link-action"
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
import AuthBrandPanel from "@/views/Auth/components/AuthBrandPanel/index.vue";

defineOptions({ name: 'RegistryView' });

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

    router.push('/Dashboard');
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
