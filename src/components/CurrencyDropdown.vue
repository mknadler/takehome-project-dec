<script setup lang="ts">
  import { ref } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'
  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore'

  const currencyTypeStore = useCurrencyTypeStore()
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)
</script>

<template>
  <label class="form-field">
    <span class="visually-hidden">Currency type</span>
    <select id="currency-type" v-model="selectedCurrency">
      <option
        v-for="currencyOption in currencyOptions"
        :key="currencyOption.uid"
        :value="currencyOption.value"
      >{{currencyOption.value}} {{currencyOption.symbol}}</option>
    </select>
  </label>
</template>

<style scoped>
  .currency-dropdown {
    display: flex;
    flex-direction: column;
    margin: 1rem 0;
  }
  select {
    height: var(--input-height);
  }
</style>
