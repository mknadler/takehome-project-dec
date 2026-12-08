<script setup lang="ts">
  defineProps<{
    msg: string
  }>()
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '../stores/currencyType'

  const currencyTypeStore = useCurrencyTypeStore()
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)

</script>

<template>
  {{ selectedCurrency }}

  <label class="currency-input">
    <span>Investable assets</span>
    <input type="text" inputmode="decimal" />
    <select id="currency-type" v-model="selectedCurrency">
      <!-- The :key is maybe an overoptimization right now, but it will help if we allow people to e.g. filter currencies in the future -->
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
