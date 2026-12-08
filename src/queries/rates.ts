import { defineQuery, useQuery } from '@pinia/colada'
import { ref } from 'vue'

export const useRates = defineQuery(() => {
  const { state, ...rest } = useQuery({
    key: ['currency-rates'],
    query: () => {
      return fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD')
      .then((res) => {
        const json = res.json();
        console.log("JSON", json)
        return json;
      }).catch((err) => {
        console.log("Error", err)
      })
    },
    autoRefetch: () => {
      return 5_000
    } 
  })

  return {
    ...rest
  }
})