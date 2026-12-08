import { ref, computed } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { useQuery } from '@pinia/colada'

import { useRates } from '@/queries/rates'

export const useConversionRatesStore = defineStore('conversionRates', () => {
  const usdToBtc = ref(0)
  const usdToEth = ref(0)
  const eurToBtc = ref(0)
  const eurToEth = ref(0)
  const gbpToBtc = ref(0)
  const gbpToEth = ref(0)
  const lastUpdatedAt = ref(0)

  return { usdToBtc, usdToEth, eurToBtc, eurToEth, gbpToBtc, gbpToEth, lastUpdatedAt }
})
