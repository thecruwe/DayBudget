<template>
  <div class="app">
    <router-view />
    <Toast />
  </div>
</template>

<script setup lang="ts">
import Toast from 'primevue/toast';
</script>

<style lang="scss" scoped>
.app {
  position: relative;
  display: flex;
  overflow: hidden;
  height: 100vh;
  min-height: 0;
  flex-direction: column;
  background: var(--bg);
}
</style>
