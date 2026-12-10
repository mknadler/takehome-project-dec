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
  import CalculationResults from '@/components/CalculationResults.vue'
  // Utils
  import { formatDatetimeForDisplay } from '@/utils/formatDatetimeForDisplay'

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

  // Holder for the data coming in from the Coinbase API
  const rates = ref({
    usd: {
      updatedAt: 0,
      toEth: 0,
      toBtc: 0
    },
    eur: {
      updatedAt: 0,
      toEth: 0,
      toBtc: 0
    },
    gbp: {
      updatedAt: 0,
      toEth: 0,
      toBtc: 0
    }
  })
  const usdUpdatedForDisplay = computed(() => {
    return formatDatetimeForDisplay(rates.value.usd.updatedAt)
  })
  const eurUpdatedForDisplay = computed(() => {
    return formatDatetimeForDisplay(rates.value.usd.updatedAt)
  })
  const gbpUpdatedForDisplay = computed(() => {
    return formatDatetimeForDisplay(rates.value.usd.updatedAt)
  })

  // Update local state holder when the query cache updates
  const updateLocalRatesState = (currencyKey: string, newData: object, oldData: object | undefined) => {
    rates.value[currencyKey].updatedAt = Date.now()
    if (!oldData) {
      rates.value[currencyKey].toEth = newData.data.rates['ETH'];
      rates.value[currencyKey].toBtc = newData.data.rates['BTC'];
    }
    if (newData?.data.rates['ETH'] !== oldData?.data.rates['ETH']) {
      rates.value[currencyKey].toEth = newData.data.rates['ETH'];
    }
    if (newData?.data.rates['BTC'] !== oldData?.data.rates['BTC']) {
      rates.value[currencyKey].toBtc = newData.data.rates['BTC'];
    }
  }
  watch(usdRateData, async(newData, oldData) => {
    updateLocalRatesState('usd', newData, oldData);
  })
  watch(eurRateData, async(newData, oldData) => {
    updateLocalRatesState('eur', newData, oldData);
  })
  watch(gbpRateData, async(newData, oldData) => {
    updateLocalRatesState('gbp', newData, oldData);
  })


  // Persist selected currency, selected assets, and selected ratio to localstorage
  currencyTypeStore.$subscribe((mutation, state) => {
    // I believe this is currently resetting if we add a new currency to the list, 
    // a good future improvement would be accounting for that in the event that we
    // added, say, yen
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('selectedCurrency', mutation.events.newValue)
    }
  })
  investableQuantityStore.$subscribe((mutation, state) => {
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('investableQuantity', mutation.events.newValue)
    }
  })
  investmentRatioStore.$subscribe((mutation, state) => {
    if (mutation.events.newValue !== mutation.events.oldValue) {
      localStorage.setItem('investmentRatio', mutation.events.newValue)
    }
  })
</script>

<template>
  <h2>What do you want to invest?</h2>
  <InvestableInputGroup></InvestableInputGroup>
  <InvestmentSlider></InvestmentSlider>
  <h2>How much you should spend on what</h2>
  <CalculationResults 
    :toBtc="rates[selectedCurrency.toLowerCase()].toBtc"
    :toEth="rates[selectedCurrency.toLowerCase()].toEth"
    :selectedCurrency="selectedCurrency"
    :ratio="ratio"
    :amount="amount">
  </CalculationResults>

  {{rates.usd.updatedAt}}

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
