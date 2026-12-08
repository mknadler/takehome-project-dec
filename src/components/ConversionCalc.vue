<script setup lang="ts">
  defineProps<{}>()
  import { useQuery } from '@pinia/colada'

  import CurrencyInput from './CurrencyInput.vue'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore' 
  import { useRates } from '@/queries/rates';

  const currencyTypeStore = useCurrencyTypeStore()
  const { rates, data, status, asyncStatus } = useRates()

  /*
  const {
   state, data, error, status, asyncStatus
  } = useQuery({
    key: ['currency-ratez'],
    query: () => {
      return fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD')
      .then((res) => {
        const json = res.json();
        console.log('json is', json);
        return json;
      })
    } 
  })
  */

  currencyTypeStore.$subscribe((mutation, state) => {
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('selectedCurrency', mutation.events.newValue)
    }
  })


  console.log("get check", data)
</script>

<template>
  Conversion Calc

  Rates: {{ rates }}

  <div v-if="asyncStatus === 'loading'">Loading...</div>
  <div v-else-if="status === 'error'">Something went wrong</div>
  <div v-else-if="data">Fetched {{data.data.rates['ETH']}}</div>

  <CurrencyInput></CurrencyInput>
</template>

<style scoped></style>
