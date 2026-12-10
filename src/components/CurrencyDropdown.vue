<script setup lang="ts">
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'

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
      >{{currencyOption.symbol}}</option>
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
    height: 3rem;
    -webkit-appearance: none;
    background: var(--color-input-bg);
    color: var(--text);
    font-size: 18px;
    padding: 0 .5rem;
    border: none;
    border-top-left-radius: 4px;
    border-bottom-left-radius: 4px;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
    border: 2px solid var(--color-border);
  }
</style>
