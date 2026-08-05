<template>
  <div class="main-layout">
    <div class="main-layout__header">
      <Button label="Главная страница"/>
      <Button label="Меню"/>
      <Button label="Профиль"/>
    </div>
  </div>
</template>

<script setup lang="ts">

import Button from "primevue/button"

defineOptions({ name: 'Index' });

</script>

<style lang="scss" src="./styles.scss" />
