<template>
  <div class="onboarding-view">
    <div class="onboarding-view__header">
      <div class="onboarding-view__logo">
        <LogoMarkSvg />

        <span class="onboarding-view__logo-name">{{ tt('shared.logoName') }}</span>
      </div>

      <EstimateBanner />
    </div>

    <div class="onboarding-view__content">
      <WizardProgress
        :current="currentStep"
        :total="totalSteps"
      />

      <component
        :is="steps[currentStep - 1]"
        @data-change="handleDataChange"
      />
    </div>

    <div class="onboarding-view__footer">
      <Button
        v-if="currentStep !== 1"
        class="onboarding-view__back-button"
        :label="tt('shared.back')"
        @click="handleBackClick"
      />

      <Button
        class="onboarding-view__next-button"
        :label="nextButtonLabel"
        @click="handleNextClick"
      />
    </div>
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import Button from "primevue/button";
import LogoMarkSvg from "@/assets/logo-mark.svg";
import EstimateBanner from "@/views/Onboarding/OnboardingView/components/EstimateBanner/index.vue";
import GoalStep from "@/views/Onboarding/OnboardingView/components/GoalStep/index.vue";
import IncomeStep from "@/views/Onboarding/OnboardingView/components/IncomeStep/index.vue";
import WizardProgress from "@/views/Onboarding/OnboardingView/components/WizardProgress/index.vue";
import ExpensesStep from "@/views/Onboarding/OnboardingView/components/ExpensesStep/index.vue";
import CustomExpensesStep from "@/views/Onboarding/OnboardingView/components/CustomExpensesStep/index.vue";
import DebtsStep from "@/views/Onboarding/OnboardingView/components/DebtsStep/index.vue";
import LeftoverStep from "@/views/Onboarding/OnboardingView/components/LeftoverStep/index.vue";
import { computed, ref } from "vue";
import router from "@/router";

defineOptions({ name: 'OnboardingView' })

const totalSteps = 6;
const currentStep = ref<number>(1);
const steps = [GoalStep, IncomeStep, ExpensesStep, CustomExpensesStep, DebtsStep, LeftoverStep];

const isLastStep = computed(() => currentStep.value === totalSteps);
const nextButtonLabel = computed(() => isLastStep.value ? tt('shared.ready') : tt('shared.next'));

const handleFinish = () => {
  router.push({ name: 'Dashboard' });
};

const handleNextClick = () => {
  if (isLastStep.value) {
    handleFinish();
    return;
  }

  currentStep.value += 1;
};

const handleBackClick = () => {
  if (currentStep.value > 1) {
    currentStep.value -= 1;
  }
};

const handleDataChange = () => {
  // TODO: Заиспользовать formData после реализации страниц шагов
};

// const formData = reactive({
//   goals: [] as string[],
//   income: 0,
//   raise: null as { month: string; amount: number } | null,
//   presetExpenses: [...],
//   customExpenses: [] as { name: string; amount: number }[],
//   debts: [] as { name: string; total: number; monthlyPayment: number }[],
//   leftover: 0,
// });

</script>

<style lang="scss" src="./styles.scss" />
