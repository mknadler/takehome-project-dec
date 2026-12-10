import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCurrencyTypeStore = defineStore('currencyType', () => {
  // Using a UID for :key-ing over in the CurrencyInput -- this is really only for if
  // there's filtering of the available currencies inflight so that Vue can remove/add them cleanly.
  // Also, I was going to say "what if the currency code names aren't always unique? it seems like a naïve assumption",
  // but I checked and ISO 4217 states that they're (supposed to be) unique, so that's nice.
  // In an ideal world these would still be more strictly typed and in a config somewhere.
  const currencyOptions = ref([
    { uid: 0, value: 'USD', symbol: '$' },
    { uid: 1, value: 'EUR', symbol: '€' },
    { uid: 2, value: 'GBP', symbol: '£' }
  ])

  const locallyStoredSelection = localStorage.getItem('selectedCurrency')
  // In a real-world situation the default selected currency may be something other than USD.
  // I'm assuming this would be a user setting and/or (and more likely) an org-wide one
  const selectedCurrency = ref(locallyStoredSelection || 'USD')

  return { currencyOptions, selectedCurrency }
})
