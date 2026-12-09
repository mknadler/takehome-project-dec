<script setup lang="ts">
  import CurrencyInput from '@/components/CurrencyInput.vue';
  import CurrencyDropdown from '@/components/CurrencyDropdown.vue';
</script>

<template>
  <div class="investable-input-group">
    <CurrencyInput></CurrencyInput>
    <CurrencyDropdown></CurrencyDropdown>
  </div>
</template>

<style scoped>
  .investable-input-group {
    display: flex;
    margin: 1rem 0;
    align-items: flex-end;
  }
</style>
