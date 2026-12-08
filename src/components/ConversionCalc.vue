<script setup lang="ts">
  defineProps<{}>()
  import CurrencyInput from './CurrencyInput.vue'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'  

  const currencyTypeStore = useCurrencyTypeStore()

  currencyTypeStore.$subscribe((mutation, state) => {
    console.log("Mutation", mutation, "State", state);
    if (mutation.events.newValue !== mutation.events.oldValue) {
      console.log("New, old", mutation.events.newValue, mutation.events.oldValue)
      localStorage.setItem('selectedCurrency', mutation.events.newValue)
    }
  })
</script>

<template>
  Conversion Calc
  <CurrencyInput></CurrencyInput>
</template>

<style scoped></style>
