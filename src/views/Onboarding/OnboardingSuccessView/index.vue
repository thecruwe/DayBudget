<template>
  <div class="onboarding-success-view">
    <div class="onboarding-success-view__header">
      <div class="onboarding-success-view__logo">
        <LogoMarkSvg />

        <span class="onboarding-success-view__logo-name">{{ tt('shared.logoName') }}</span>
      </div>
    </div>

    <div class="onboarding-success-view__content">
      <div class="onboarding-success-view__success">
        <div class="onboarding-success-view__icon-badge">
          <CheckIconSvg />
        </div>

        <h2 class="onboarding-success-view__title">
          {{ tt('onboardingSuccessView.dataCollected') }}
        </h2>

        <p class="onboarding-success-view__subtitle">
          {{ tt('onboardingSuccessView.successText') }}
        </p>

        <Button
          class="onboarding-success-view__button"
          :label="tt('onboardingSuccessView.goToScaleOfDay')"
          @click="handleFinishClick"
        />
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import tt from '@/i18n/utils/translateText.ts';
import LogoMarkSvg from "@/assets/logo-mark.svg";
import CheckIconSvg from "@/assets/check-icon.svg";
import Button from 'primevue/button';
import router from "@/router";

defineOptions({ name: 'OnboardingSuccessView' });

const handleFinishClick = (): void => {
  router.push({ name: 'Dashboard' });
};

</script>

<style lang="scss" src="./style.scss" />
