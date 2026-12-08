<template>
  <div class="goal-step">
    <div class="goal-step__header">
      <h2 class="goal-step__title">
        {{ tt('onboardingView.goalStep.title') }}
      </h2>

      <span class="goal-step__subtitle">{{ tt('onboardingView.goalStep.subtitle') }}</span>
    </div>

    <div class="goal-step__content">
      <button
        v-for="(option, index) in options"
        :key="index"
        :aria-pressed="isGoalSelected(option.value)"
        class="goal-step__choice"
        @click="handleGoalClick(option.value)"
      >
        <div class="goal-step__check">
          <CheckIconSvg
            v-if="isGoalSelected(option.value)"
            class="goal-step__check-icon"
          />
        </div>
        <span class="goal-step__choice-label">{{ option.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">

import { computed } from "vue";
import tt from '@/i18n/utils/translateText.ts';
import CheckIconSvg from '@/assets/check-icon.svg';

defineOptions({ name: 'GoalStep' })

const props = defineProps<{ goals: string[] }>();
const emit = defineEmits<{ 'update:goals': [value: string[]] }>();

const options = computed(() => [
  {
    label: tt('onboardingView.goalStep.accumulate'),
    value: "accumulate",
  },
  {
    label: tt('onboardingView.goalStep.payOffDebts'),
    value: "payOffDebts",
  },
  {
    label: tt('onboardingView.goalStep.whereMoneyGoes'),
    value: "whereMoneyGoes",
  },
]);

const isGoalSelected = (value: string) => props.goals.includes(value);

const handleGoalClick = (value: string) => {
  const next = isGoalSelected(value)
    ? props.goals.filter((goal) => goal !== value)
    : [...props.goals, value];

  emit('update:goals', next);
};

</script>

<style lang="scss" src="./styles.scss" />
