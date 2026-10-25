<template>
  <div class="income-step">
    <div class="income-step__header">
      <h2 class="income-step__title">
        {{ tt('shared.income') }}
      </h2>
      <span class="income-step__subtitle">{{ tt('onboardingView.incomeStep.subtitle') }}</span>
    </div>

    <div class="income-step__content">
      <div class="income-step__income-field">
        <span class="income-step__span">{{ tt('onboardingView.incomeStep.monthlyIncome') }}</span>

        <InputNumber
          class="income-step__input"
          placeholder="150 000"
        />
      </div>

      <div class="income-step__raise-toggle">
        <span>{{ tt('onboardingView.incomeStep.raiseExpected') }}</span>

        <ToggleSwitch v-model="isRaiseExpected" />
      </div>

      <div
        v-if="isRaiseExpected"
        class="income-step__raise-fields"
      >
        <div class="income-step__raise-field">
          <span class="income-step__span">{{ tt('onboardingView.incomeStep.whichMonth') }}</span>

          <InputText
            class="income-step__input"
            placeholder="Март 2027"
          />
        </div>

        <div class="income-step__raise-field">
          <span class="income-step__span">{{ tt('onboardingView.incomeStep.newIncome') }}</span>

          <InputNumber
            placeholder="180 000"
            class="income-step__input"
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
import { ref } from "vue";

defineOptions({ name: 'IncomeStep' })

const isRaiseExpected = ref<boolean>(false);

</script>

<style lang="scss" src="./styles.scss" />
