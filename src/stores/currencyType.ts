import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCurrencyTypeStore = defineStore('currencyType', () => {
  const currencyOptions = ref([
    { uid: 0, value: 'USD', symbol: '$' },
    { uid: 1, value: 'EUR', symbol: '€' },
    { uid: 2, value: 'GBP', symbol: '£' }
  ])

  const locallyStoredSelection = localStorage.getItem('selectedCurrency')
  const selectedCurrency = ref(locallyStoredSelection || 'USD')

  return { currencyOptions, selectedCurrency }
})
