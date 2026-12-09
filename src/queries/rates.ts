import { defineQuery, useQuery } from '@pinia/colada'
import { ref } from 'vue'


// These all could/should be combined via defineQueryOptions
export const useUsdRateQuery = defineQuery(() => {
  const { state, ...rest } = useQuery({
    key: ['usd-rates'],
    query: () => {
      return fetch('https://api.coinbase.com/v2/exchange-rates?currency=USD')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch rates');
        }
        const json = res.json();
        return json;
      }).catch((err) => {
        console.log("Error", err)
        throw(err);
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

export const useEurRateQuery = defineQuery(() => {
  const { state, ...rest } = useQuery({
    key: ['eur-rates'],
    query: () => {
      return fetch('https://api.coinbase.com/v2/exchange-rates?currency=EUR')
      .then((res) => {
        const json = res.json();
        return json;
      }).catch((err) => {
        console.log("Error", err)
        throw(err);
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

export const useGbpRateQuery = defineQuery(() => {
  const { state, ...rest } = useQuery({
    key: ['gbp-rates'],
    query: () => {
      return fetch('https://api.coinbase.com/v2/exchange-rates?currency=GBP')
      .then((res) => {
        const json = res.json();
        return json;
      }).catch((err) => {
        console.log("Error", err)
        throw(err);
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