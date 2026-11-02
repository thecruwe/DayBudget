<template>
  <div class="estimate-banner">
    <div class="estimate-banner__details">
      <span class="estimate-banner__label">{{ tt('onboardingView.estimateBanner.title') }}</span>

      <span class="estimate-banner__empty-note">{{ tt('onboardingView.estimateBanner.emptyNote') }}</span>
    </div>

    <SunIconSvg class="estimate-banner__icon" />
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import SunIconSvg from '@/assets/sun-icon.svg';

defineOptions({ name: 'EstimateBanner' });

</script>

<style lang="scss" src="./styles.scss" />
