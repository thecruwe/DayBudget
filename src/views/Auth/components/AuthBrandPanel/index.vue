<template>
  <div class="auth-brand-panel">
    <div class="auth-brand-panel__logo">
      <LogoMark />
      <span>{{ tt('shared.logoName') }}</span>
    </div>

    <div class="auth-brand-panel__gauge">
      <DailyScaleGauge class="auth-brand-panel__gauge-icon" />

      <div class="auth-brand-panel__gauge-details">
        <span class="auth-brand-panel__gauge-value">1 240 ₽</span>
        <span class="auth-brand-panel__gauge-caption">{{ tt('shared.dailyLimitCaption') }}</span>
      </div>
    </div>

    <div class="auth-brand-panel__footer">
      <span class="auth-brand-panel__tagline">{{ tt('shared.tagline') }}</span>
      <span class="auth-brand-panel__copyright">{{ tt('shared.copyright') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">

import tt from '@/i18n/utils/translateText.ts';
import LogoMark from '@/assets/logo-mark.svg';
import DailyScaleGauge from '@/assets/daily-scale-gauge.svg';

defineOptions({ name: 'AuthBrandPanel' });

</script>

<style lang="scss" src="./style.scss" />

