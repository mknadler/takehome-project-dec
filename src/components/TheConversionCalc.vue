<script setup lang="ts">
  import { watch, ref, computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useQuery, useQueryCache } from '@pinia/colada'
  // Stores
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore' 
  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore' 
  import { useInvestmentRatioStore } from '@/stores/investmentRatioStore'
  // Queries
  import { useUsdRateQuery, useEurRateQuery, useGbpRateQuery } from '@/queries/rates';
  // Components
  import InvestableInputGroup from '@/components/InvestableInputGroup.vue'
  import InvestmentSlider from '@/components/InvestmentSlider.vue'

  // Store initialization
  const currencyTypeStore = useCurrencyTypeStore()
  const investableQuantityStore = useInvestableQuantityStore()
  const investmentRatioStore = useInvestmentRatioStore();
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)
  const { amount } = storeToRefs(investableQuantityStore)
  const { ratio } = storeToRefs(investmentRatioStore);

  // Query initialization
  const { data: usdRateData, status: usdRateStatus, asyncStatus: usdAsyncStatus } = useUsdRateQuery()
  const { data: eurRateData, status: eurRateStatus, asyncStatus: eurAsyncStatus } = useEurRateQuery()
  const { data: gbpRateData, status: gbpRateStatus, asyncStatus: gbpAsyncStatus } = useGbpRateQuery()
  const queryCache = useQueryCache()

  // Data storage for what we actually want to render as far as rates go
  const usdToEth = ref(0)
  const usdToBtc = ref(0)
  const eurToEth = ref(0)
  const eurToBtc = ref(0)
  const gbpToEth = ref(0)
  const gbpToBtc = ref(0)
  const usdUpdatedAt = ref(0)
  const eurUpdatedAt = ref(0)
  const gbpUpdatedAt = ref(0)

  const usdUpdatedForDisplay = computed(() => {
    if (usdUpdatedAt && usdUpdatedAt !== 0) {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }).format(usdUpdatedAt.value)
    }
  })
  const eurUpdatedForDisplay = computed(() => {
    if (eurUpdatedAt && eurUpdatedAt !== 0) {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }).format(eurUpdatedAt.value)
    }
  })
  const gbpUpdatedForDisplay = computed(() => {
    if (gbpUpdatedAt && gbpUpdatedAt !== 0) {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }).format(gbpUpdatedAt.value)
    }
  })
  // Dedupe this
  const displayedAmount = computed(() => {
    // For the purposes of this takehome I'm leaving this as en-US but in the real world I'd add some check for locale and/or expect currency display style to be a user profile sort of setting. I did check that it works with other currencies.
    return new Intl.NumberFormat("en-US", { style: "currency", currency: selectedCurrency.value}).format(amount.value)
  })

  currencyTypeStore.$subscribe((mutation, state) => {
    // This is currently resetting if we add a new currency to the list, make it more focused on a future pass
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('selectedCurrency', mutation.events.newValue)
    }
  })
  investableQuantityStore.$subscribe((mutation, state) => {
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('investableQuantity', mutation.events.newValue)
    }
  })

  // Figure out a way to factory these if possible, probably add a way to fallback to old rates if the last pull was bad
  watch(usdRateData, async(newData, oldData) => {
    usdUpdatedAt.value = Date.now()
    if (!oldData) {
      usdToEth.value = newData.data.rates['ETH']
      usdToBtc.value = newData.data.rates['BTC']
    }
    if (newData?.data.rates['ETH'] !== oldData?.data.rates['ETH']) {
      usdToEth.value = newData.data.rates['ETH']
      console.log("changed usd eth", newData?.data.rates['ETH'], oldData?.data.rates['ETH'])
    }
    if (newData?.data.rates['BTC'] !== oldData?.data.rates['BTC']) {
      usdToBtc.value = newData.data.rates['BTC']
    }
  })

  watch(eurRateData, async(newData, oldData) => {
    eurUpdatedAt.value = Date.now()
    if (!oldData) {
      eurToEth.value = newData.data.rates['ETH']
      eurToBtc.value = newData.data.rates['BTC']
    }
    if (newData?.data.rates['ETH'] !== oldData?.data.rates['ETH']) {
      eurToEth.value = newData.data.rates['ETH']
    }
    if (newData?.data.rates['BTC'] !== oldData?.data.rates['BTC']) {
      eurToBtc.value = newData.data.rates['BTC']
    }
  })

  watch(gbpRateData, async(newData, oldData) => {
    gbpUpdatedAt.value = Date.now()
    if (!oldData) {
      gbpToEth.value = newData.data.rates['ETH']
      gbpToBtc.value = newData.data.rates['BTC']
    }
    if (newData?.data.rates['ETH'] !== oldData?.data.rates['ETH']) {
      gbpToEth.value = newData.data.rates['ETH']
    }
    if (newData?.data.rates['BTC'] !== oldData?.data.rates['BTC']) {
      gbpToBtc.value = newData.data.rates['BTC']
    }
  })
</script>

<template>

  <div class="visually-hidden">
    Updated at: {{ usdUpdatedForDisplay }}
    status: {{ usdRateStatus }}
    {{ gbpRateStatus }} {{ eurRateStatus }}

    <h2>USD</h2>
    Updated at: {{usdUpdatedForDisplay}}<br/>
    to ETH: {{usdToEth}}, dollars per ETH: {{(1/usdToEth).toFixed(2)}}<br/> 
    to BTC: {{usdToBtc}}, dollars per Btc: {{(1/usdToBtc).toFixed(2)}}<br/>

    with {{amount}}: {{(amount * .7 * usdToBtc).toFixed(5)}} btc, {{(amount * .3 * usdToEth).toFixed(5)}} eth 

    <h2>EUR</h2>
    Updated at: {{eurUpdatedForDisplay}}<br/>
    to ETH: {{eurToEth}}<br/>
    to BTC: {{eurToBtc}}<br/>

    <h2>GBP</h2>
    Updated at: {{gbpUpdatedForDisplay}}<br/>
    to ETH: {{gbpToEth}}<br/>
    to BTC: {{gbpToBtc}}<br/>

    amt: {{ amount }}
  </div>
  <InvestableInputGroup></InvestableInputGroup>
  <InvestmentSlider></InvestmentSlider>
      to ETH: {{usdToEth}}, dollars per ETH: {{(1/usdToEth).toFixed(2)}}<br/> 
    to BTC: {{usdToBtc}}, dollars per Btc: {{(1/usdToBtc).toFixed(2)}}<br/>

    with {{displayedAmount}}: {{(amount * ratio/100 * usdToBtc).toFixed(5)}} btc, {{(amount * (100-ratio)/100 * usdToEth).toFixed(5)}} eth
    <div v-if="selectedCurrency === 'USD'">
      {{(amount * ratio/100 * usdToBtc).toFixed(4)}} btc, 
      {{(amount * (100-ratio)/100 * usdToEth).toFixed(4)}} eth
    </div>
    <div v-else-if="selectedCurrency === 'EUR'">
      {{(amount * ratio/100 * eurToBtc).toFixed(4)}} btc, 
      {{(amount * (100-ratio)/100 * eurToEth).toFixed(4)}} eth
    </div>
    <div v-else-if="selectedCurrency === 'GBP'">
      {{(amount * ratio/100 * gbpToBtc).toFixed(4)}} btc, 
      {{(amount * (100-ratio)/100 * gbpToEth).toFixed(4)}} eth
    </div>

    <div v-if="selectedCurrency === 'USD'">
      Last updated at: {{ usdUpdatedForDisplay }}
    </div>
    <div v-else-if="selectedCurrency === 'EUR'">
      Last updated at: {{ eurUpdatedForDisplay }}
    </div>
    <div v-else-if="selectedCurrency === 'GBP'">
      Last updated at: {{ gbpUpdatedForDisplay }}
    </div>
</template>

<style scoped></style>
