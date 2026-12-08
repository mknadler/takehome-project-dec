import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useConversionRatesStore = defineStore('conversionRates', () => {
  const usdToBtc = ref({value: 0, lastUpdatedAt: undefined})
  const usdToEth = ref({value: 0, lastUpdatedAt: undefined})
  const eurToBtc = ref({value: 0, lastUpdatedAt: undefined})
  const eurToEth = ref({value: 0, lastUpdatedAt: undefined})
  const gbpToBtc = ref({value: 0, lastUpdatedAt: undefined})
  const gbpToEth = ref({value: 0, lastUpdatedAt: undefined})

  return { usdToBtc, usdToEth, eurToBtc, eurToEth, gbpToBtc, gbpToEth }
})
