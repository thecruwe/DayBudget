<template>
  <div class="custom-expenses-step">
    <div class="custom-expenses-step__header">
      <h2 class="custom-expenses-step__title">
        {{ tt('onboardingView.customExpensesStep.title') }}
      </h2>
      <span class="custom-expenses-step__subtitle">{{ tt('onboardingView.customExpensesStep.subtitle') }}</span>
    </div>

    <div class="custom-expenses-step__content">
      <span
        v-if="customExpenses.length === 0"
        class="custom-expenses-step__empty-note"
      >
        {{ tt('onboardingView.customExpensesStep.emptyNote') }}
      </span>

      <div
        v-else
        class="custom-expenses-step__custom-rows"
      >
        <div
          v-for="customExpense in customExpenses"
          :key="customExpense.id"
          class="custom-expenses-step__custom-row"
        >
          <InputText
            :placeholder="tt('shared.nameOfExpense')"
            class="custom-expenses-step__expense-label"
            :model-value="getCustomExpenseLabel(customExpense.id)"
            @update:model-value="handleExpenseLabelChange($event, customExpense.id)"
          />

          <InputNumber
            placeholder="0 ₽"
            class="custom-expenses-step__expense-value"
            :model-value="getCustomExpenseValue(customExpense.id)"
            @update:model-value="handleExpenseValueChange($event, customExpense.id)"
          />

          <button
            class="custom-expenses-step__expense-button"
            @click="handleCustomExpenseStepDelete(customExpense.id)"
          >
            <CloseIconSvg />
          </button>
        </div>
      </div>

      <button
        class="custom-expenses-step__add-button"
        @click="handleCustomExpenseStepAdd"
      >
        + {{ tt('shared.addExpense') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import tt from '@/i18n/utils/translateText.ts';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import CloseIconSvg from '@/assets/close-icon.svg';
import { useView } from './application/useView.ts';
import {
  TCustomExpensesStepEmits,
  TCustomExpensesStepProps,
} from "./domain/types.ts";

defineOptions({ name: 'CustomExpensesStep' })

const props = defineProps<TCustomExpensesStepProps>();
const emit = defineEmits<TCustomExpensesStepEmits>();

const {
  handleCustomExpenseStepAdd,
  handleCustomExpenseStepDelete,
  handleExpenseLabelChange,
  handleExpenseValueChange,
  getCustomExpenseLabel,
  getCustomExpenseValue,
} = useView(props, emit);

</script>

<style lang="scss" src="./styles.scss" />
