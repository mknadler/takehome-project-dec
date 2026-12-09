import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useInvestableQuantityStore = defineStore('investableQuantity', () => {
  const locallyStoredQuantity = localStorage.getItem('investableQuantity')
  const amount = ref(locallyStoredQuantity || 1000)

  return { amount }
})
