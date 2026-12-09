<script setup lang="ts">
  defineProps<{
  }>()
  import { ref } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'
  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore'
  import CurrencyInput from '@/components/CurrencyInput.vue';


  const currencyTypeStore = useCurrencyTypeStore()
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)

</script>

<template>
  Selected currency: {{ selectedCurrency }}
  <label class="currency-input">
    <span>Investable assets</span>
    <CurrencyInput></CurrencyInput>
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
    display: block;
    margin: 1rem 0;
  }
</style>
