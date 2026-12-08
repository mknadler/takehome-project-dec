import { defineQuery, useQuery } from '@pinia/colada'
import { ref } from 'vue'

export const useRates = defineQuery(() => {
  const rates = ref({
    usdEth: {
      rate: 0,
      lastUpdatedAt: 0
    },
    usdBtc: {
      rate: 0,
      lastUpdatedAt: 0
    }
  })

  const { state, ...rest } = useQuery({
    key: ['currency-ratez'],
    query: () => {
      return fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD')
      .then((res) => {
        const json = res.json();
        return json;
      })
    } 
  })

  return {
    ...rest,
    rates
  }
})