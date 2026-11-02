<template>
  <div class="debts-step">
    <div class="debts-step__header">
      <h2 class="debts-step__title">
        {{ tt('onboardingView.debtsStep.title') }}
      </h2>
      <span class="debts-step__subtitle">{{ tt('onboardingView.debtsStep.subtitle') }}</span>
    </div>

    <div class="debts-step__content">
      <span
        v-if="debts.length === 0"
        class="debts-step__empty-note"
      >
        {{ tt('onboardingView.debtsStep.emptyNote') }}
      </span>

      <div
        v-else
        class="debts-step__list"
      >
        <div
          v-for="debt in debts"
          :key="debt.id"
          class="debts-step__item"
        >
          <div class="debts-step__item-row">
            <InputText
              class="debts-step__name"
              :placeholder="tt('shared.nameOfDebt')"
              :model-value="getDebtName(debt.id)"
              @update:model-value="handleDebtNameChange($event, debt.id)"
            />
            <button
              class="debts-step__delete-button"
              @click="handleDebtDelete(debt.id)"
            >
              <CloseIconSvg />
            </button>
          </div>

          <div class="debts-step__item-row">
            <InputNumber
              class="debts-step__total"
              :placeholder="tt('onboardingView.debtsStep.totalAmount')"
              :model-value="getDebtTotalAmount(debt.id)"
              @update:model-value="handleDebtTotalAmountChange($event, debt.id)"
            />
            <InputNumber
              class="debts-step__monthly-payment"
              :placeholder="tt('onboardingView.debtsStep.monthlyPayment')"
              :model-value="getDebtMonthlyPayment(debt.id)"
              @update:model-value="handleDebtMonthlyPaymentChange($event, debt.id)"
            />
          </div>
        </div>
      </div>


      <button
        class="debts-step__add-button"
        @click="handleDebtAdd"
      >
        + {{ tt('shared.addDebt') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import InputText from 'primevue/inputtext';
import InputNumber from 'primevue/inputnumber';
import CloseIconSvg from '@/assets/close-icon.svg';
import { useView } from "@/views/Onboarding/OnboardingView/components/DebtsStep/application/useView.ts";
import { TDebtsStepEmits, TDebtsStepProps } from "@/views/Onboarding/OnboardingView/components/DebtsStep/domain/types.ts";

defineOptions({ name: 'DebtsStep' })

const props = defineProps<TDebtsStepProps>();
const emit = defineEmits<TDebtsStepEmits>();

const {
  getDebtName,
  getDebtTotalAmount,
  getDebtMonthlyPayment,
  handleDebtAdd,
  handleDebtDelete,
  handleDebtNameChange,
  handleDebtTotalAmountChange,
  handleDebtMonthlyPaymentChange,
} = useView(props, emit);

</script>

<style lang="scss" src="./styles.scss" />
