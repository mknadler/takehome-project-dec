import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useInvestmentRatioStore = defineStore('investmentRatio', () => {
  const locallyStoredRatio = localStorage.getItem('investmentRatio')
  const ratio = ref(locallyStoredRatio || 70)
  console.log("Ratio", ratio);
  return { ratio }
})
