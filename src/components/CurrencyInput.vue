<script setup lang="ts">
  defineProps<{
  }>()
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '../stores/currencyTypeStore'

  const currencyTypeStore = useCurrencyTypeStore()
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)
</script>

<template>
  Selected currency: {{ selectedCurrency }}
  USD to ETH conversion: 


  <label class="currency-input">
    <span>Investable assets</span>
    <input type="text" inputmode="decimal" />
    <select id="currency-type" v-model="selectedCurrency">
      <option
        v-for="currencyOption in currencyOptions"
        :key="currencyOption.uid"
        :value="currencyOption.value"
      >{{currencyOption.value}}</option>
    </select>
  </label>
</template>

<style scoped>
  .currency-input {
    display: flex;
    margin: 1rem 0;
  }
</style>
