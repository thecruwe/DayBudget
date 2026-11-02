<template>
  <div class="wizard-progress">
    <div class="wizard-progress__track">
      <div
        v-for="n in total"
        :key="n"
        class="wizard-progress__seg"
        :class="{ 'wizard-progress__seg--done': n < current }"
      />
    </div>

    <span class="wizard-progress__label">Шаг {{ current }} из {{ total }}</span>
  </div>
</template>

<script setup lang="ts">

defineOptions({ name: 'WizardProgress' })

type TWizardProgressProps = {
  current: number,
  total: number,
};

const props = defineProps<TWizardProgressProps>();

</script>

<style lang="scss" src="./styles.scss" />
