<template>
  <div class="income-step">
    <div class="income-step__header">
      <h2 class="income-step__title">
        {{ tt('shared.income') }}
      </h2>
      <span class="income-step__subtitle">{{ tt('onboardingView.incomeStep.subtitle') }}</span>
    </div>

    <div class="income-step__content">
      <div class="income-step__field">
        <span class="income-step__field-label">{{ tt('onboardingView.incomeStep.monthlyIncome') }}</span>

        <InputNumber
          class="income-step__field-value"
          placeholder="150 000"
          :model-value="income.income"
          @update:model-value="handleIncomeChange"
        />
      </div>

      <div class="income-step__raise-toggle">
        <span class="income-step__field-label">{{ tt('onboardingView.incomeStep.raiseExpected') }}</span>

        <ToggleSwitch
          :model-value="income.isRaiseExpected"
          @update:model-value="handleRaiseToggle"
        />
      </div>

      <div
        v-if="income.isRaiseExpected"
        class="income-step__raise-fields"
      >
        <div class="income-step__field">
          <span class="income-step__field-label">{{ tt('onboardingView.incomeStep.whichMonth') }}</span>

          <InputText
            class="income-step__field-value"
            placeholder="Март 2027"
            :model-value="income.whichMonth"
            @update:model-value="handleWhichMonthChange"
          />
        </div>

        <div class="income-step__field">
          <span class="income-step__field-label">{{ tt('onboardingView.incomeStep.newIncome') }}</span>

          <InputNumber
            class="income-step__field-value"
            placeholder="180 000"
            :model-value="income.newIncome"
            @update:model-value="handleNewIncomeChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import InputNumber from 'primevue/inputnumber';
import InputText from 'primevue/inputtext';
import ToggleSwitch from 'primevue/toggleswitch';
import {
  TIncomeStepEmits,
  TIncomeStepProps
} from "@/views/Onboarding/OnboardingView/components/IncomeStep/domain/types.ts";
import { useView } from "@/views/Onboarding/OnboardingView/components/IncomeStep/application/useView.ts";

defineOptions({ name: 'IncomeStep' })

const props = defineProps<TIncomeStepProps>();
const emit = defineEmits<TIncomeStepEmits>();

const {
  handleIncomeChange,
  handleRaiseToggle,
  handleWhichMonthChange,
  handleNewIncomeChange,
} = useView(props, emit);

</script>

<style lang="scss" src="./styles.scss" />
