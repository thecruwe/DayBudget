<template>
  <div class="expenses-step">
    <div class="expenses-step__header">
      <h2 class="expenses-step__title">
        {{ tt('onboardingView.expensesStep.title') }}
      </h2>
      <span
        v-if="isKnowMode"
        class="expenses-step__subtitle"
      >
        {{ tt('onboardingView.expensesStep.subtitle') }}
      </span>
    </div>

    <div class="expenses-step__content">
      <div class="expenses-step__tabs">
        <button
          v-for="(tab, index) in tabsConfig"
          :key="index"
          :aria-pressed="isTrackModeSelected(tab.value)"
          class="expenses-step__tab"
          @click="handleTrackModeClick(tab.value)"
        >
          {{ tab.label }}
        </button>
      </div>

      <div
        v-if="isKnowMode"
        class="expenses-step__preset-list"
      >
        <div
          v-for="category in presetCategories"
          :key="category.value"
          class="expenses-step__item"
        >
          <span class="expenses-step__item-label">{{ category.label }}</span>
          <InputNumber
            class="expenses-step__item-value"
            placeholder="0 ₽"
            :model-value="getCategoryAmount(category.value)"
            @update:model-value="handleAmountChange($event, category.value)"
          />

          <button
            class="expenses-step__item-required-action"
            :aria-pressed="isCategoryRequired(category.value)"
            @click="handleRequiredToggle(category.value)"
          >
            {{ tt('shared.necessarily') }}
          </button>
        </div>
      </div>

      <div
        v-else
        class="expenses-step__observe-note"
      >
        <AlertIconSvg class="expenses-step__observe-note-icon" />

        <span class="expenses-step__observe-note-title">{{ tt('onboardingView.expensesStep.observeText') }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import InputNumber from "primevue/inputnumber";
import AlertIconSvg from "@/assets/alert-icon.svg";
import { useView } from "./application/useView.ts";
import { TExpensesStepEmits, TExpensesStepProps } from "./domain/types.ts";

defineOptions({ name: 'ExpensesStep' })

const props = defineProps<TExpensesStepProps>();

const emit = defineEmits<TExpensesStepEmits>();

const {
  tabsConfig,
  presetCategories,
  isKnowMode,

  isTrackModeSelected,
  isCategoryRequired,
  getCategoryAmount,
  handleTrackModeClick,
  handleRequiredToggle,
  handleAmountChange,
} = useView(props, emit);

</script>

<style lang="scss" src="./styles.scss" />
