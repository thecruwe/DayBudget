<template>
  <div class="leftover-step">
    <div class="leftover-step__header">
      <h2 class="leftover-step__title">
        {{ tt('onboardingView.leftoverStep.title') }}
      </h2>
      <span class="leftover-step__subtitle">{{ tt('onboardingView.leftoverStep.subtitle') }}</span>
    </div>

    <div class="leftover-step__content">
      <span class="leftover-step__label">{{ tt('onboardingView.leftoverStep.defaultRemainder') }}</span>
      <InputNumber
        class="leftover-step__input"
        placeholder="10 000"
        :model-value="leftover"
        @update:model-value="handleLeftoverChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import InputNumber from "primevue/inputnumber";

type TLeftoverStepProps = {
  leftover: number | null;
};

type TLeftoverStepEmits = {
  (event: 'update:leftover', value: number | null): void;
};

defineOptions({ name: 'LeftoverStep' })

defineProps<TLeftoverStepProps>();
const emit = defineEmits<TLeftoverStepEmits>();

const handleLeftoverChange = (value: number | null): void => {
  emit('update:leftover', value);
};

</script>

<style lang="scss" src="./styles.scss" />
