<template>
  <div class="app">
    <router-view />
  </div>
</template>

<script setup lang="ts">

</script>

<style lang="scss" scoped>
.app {
  position: relative;
  display: flex;
  overflow: hidden;
  height: 100vh;
  min-height: 0;
  flex-direction: column;
  background: #FAFAFA;
}
</style>
