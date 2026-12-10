import { defineQuery, defineQueryOptions, useQuery } from '@pinia/colada'
import { ref } from 'vue'

export const rateQuery = defineQueryOptions(
  ({currency} : { currency: 'usd' | 'eur' | 'gbp' }) => ({
    key: [`${currency}-rates`],
    query: () => {
      return fetch(`https://api.coinbase.com/v2/exchange-rates?currency=${currency.toUpperCase()}`)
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
    }
  })
)