<script setup lang="ts">
  defineProps<{}>()
  import { useQuery, useQueryCache } from '@pinia/colada'
  import { storeToRefs } from 'pinia'
  import CurrencyInput from './CurrencyInput.vue'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore' 
  import { useConversionRatesStore } from '@/stores/conversionRatesStore' 
  import { useRates } from '@/queries/rates';
  import { watch, ref } from 'vue'

  const currencyTypeStore = useCurrencyTypeStore()
  const conversionRatesStore = useConversionRatesStore()

  const { data, status, asyncStatus } = useRates()
  const usdToEth = ref(0)
  const updatedAt = ref(0)

  currencyTypeStore.$subscribe((mutation, state) => {
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('selectedCurrency', mutation.events.newValue)
    }
  })

  watch(data, async(newData, oldData) => {
    updatedAt.value = Date.now()
    if (!oldData) {
      usdToEth.value = newData.data.rates['ETH']
    }
    if (newData?.data.rates['ETH'] !== oldData?.data.rates['ETH']) {
      usdToEth.value = newData.data.rates['ETH']
    }
  })
</script>

<template>
  Conversion Calc

  {{ updatedAt }}

  <!--
  <div v-if="asyncStatus === 'loading'">Loading...</div>
  <div v-else-if="status === 'error'">Something went wrong</div>
  -->

  <div>usd to eth: {{usdToEth}}</div>

  <CurrencyInput></CurrencyInput>
</template>

<style scoped></style>
