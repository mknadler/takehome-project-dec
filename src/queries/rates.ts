import { defineQuery, defineQueryOptions, useQuery } from '@pinia/colada'
import { ref } from 'vue'

class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message)
  }
}

// Simulating some network or API hiccup.
let shouldFailCounter = 5;
let shouldFail = false;
let allowFailures = true;

export const rateQuery = defineQueryOptions(
  ({currency} : { currency: 'usd' | 'eur' | 'gbp' }) => ({
    key: [`${currency}-rates`],
    query: () => {
      return fetch(`https://api.coinbase.com/v2/exchange-rates?currency=${currency.toUpperCase()}`)
      .then((res) => {
        if (allowFailures) {
          if (shouldFail === true) {
            shouldFail = false;
            allowFailures = false;
            throw new ApiError(200, 'Something went wrong on purpose. Please wait.');
          } else {
            if (shouldFailCounter >= 0) {
              shouldFailCounter--;
            } else {
              shouldFail = true;
            }
          }
        }
        if (!res.ok) {
          throw new ApiError(res.status, res.statusText || 'Something went wrong. Please try again later.');
        }
        const json = res.json();
        return json;
      }).catch((err) => {
        console.log("Error", err)
        // Logging to a 3rd party logging platform might go here (or via PiniaColadaQueryHooksPlugin)
        throw(err);
      })
    },
    autoRefetch: () => {
      return 5_000
    } 
  })
)