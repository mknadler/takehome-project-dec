<script setup lang="ts">
  import { watch, ref, computed, onMounted, onUnmounted } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useQuery, useQueryCache } from '@pinia/colada'
  // Stores
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore' 
  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore' 
  import { useInvestmentRatioStore } from '@/stores/investmentRatioStore'
  // Queries
  import { rateQuery } from '@/queries/rates';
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

  // Queries. A good improvement here would be adding some initial or fallback data, maybe.
  const { data: usdRateData, status: usdRateStatus, asyncStatus: usdAsyncStatus, error: usdError } = useQuery(() => rateQuery({ currency: 'usd' }));
  const { data: eurRateData, status: eurRateStatus, asyncStatus: eurAsyncStatus, error: eurError } = useQuery(() => rateQuery({ currency: 'eur' }));
  const { data: gbpRateData, status: gbpRateStatus, asyncStatus: gbpAsyncStatus, error: gbpError } = useQuery(() => rateQuery({ currency: 'gbp' }));
  const queryCache = useQueryCache()

  
  interface Rate {
    updatedAt: number;
    toEth: number;
    toBtc: number;
  }
  interface Rates {
    usd: Rate;
    eur: Rate;
    gbp: Rate;
  }
  // Holder for the data coming in from the Coinbase API
  const rates = ref<Rates>({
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
  const updateLocalRatesState = (currencyKey: keyof Rates, newData: any, oldData: any) => {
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
  // Would be nice for these to be consolidated
  watch(usdRateData, async(newData, oldData) => {
    if (usdError.value) {
      let cachedData = queryCache.get(['usd-rates'])?.state.value.data;
      updateLocalRatesState('usd', cachedData, oldData)
    } else {
      updateLocalRatesState('usd', newData, oldData);
    }
  })
  watch(eurRateData, async(newData, oldData) => {
    if (eurError.value) {
      let cachedData = queryCache?.get(['eur-rates'])?.state.value.data;
      updateLocalRatesState('eur', cachedData, oldData)
    } else {
      updateLocalRatesState('eur', newData, oldData);
    }
  })
  watch(gbpRateData, async(newData, oldData) => {
    if (gbpError.value) {
      let cachedData = queryCache?.get(['gbp-rates'])?.state.value.data;
      if (cachedData) {
        updateLocalRatesState('gbp', cachedData, oldData)
      }
    } else {
      updateLocalRatesState('gbp', newData, oldData);
    }
  })

  // Persist selected currency, selected assets, and selected ratio to localstorage

  // I believe this first one is possibly currently resetting if we add a new currency to the list, 
  // a good future improvement would be accounting for that in the event that we
  // added, say, yen. That may have only been an issue in the previous version of this bit of code which
  // was using Pinia's mutation.events.
  currencyTypeStore.$subscribe((mutation, state) => {
    localStorage.setItem('selectedCurrency', state.selectedCurrency)
  })
  investableQuantityStore.$subscribe((mutation, state) => {
    localStorage.setItem('investableQuantity', String(state.amount))
  })
  investmentRatioStore.$subscribe((mutation, state) => {
    localStorage.setItem('investmentRatio', String(state.ratio))
  })

  const currencyKey = computed(() => {
    return selectedCurrency.value.toLowerCase() as keyof Rates;
  })

  // Error handling and such
  const allDataReady = computed(() => {
    let usdLoaded = rates.value.usd.updatedAt && rates.value.usd.toBtc && rates.value.usd.toEth;
    let eurLoaded = rates.value.eur.updatedAt && rates.value.eur.toBtc && rates.value.eur.toEth;
    let gbpLoaded = rates.value.gbp.updatedAt && rates.value.gbp.toBtc && rates.value.gbp.toEth;
    return usdLoaded && eurLoaded && gbpLoaded;
  })
  const showErrors = ref(false);
  let delayTimer: ReturnType<typeof setTimeout>;
  onMounted(() => {
    delayTimer = setTimeout(() => { showErrors.value = true }, 1000)
  })
  onUnmounted(() => {
    clearTimeout(delayTimer);
  })
</script>

<template>
  <div v-if="showErrors && !allDataReady">
    Something went wrong. Please wait.
  </div>
  <div v-else>
    <h2>What do you want to invest?</h2>
    <InvestableInputGroup></InvestableInputGroup>
    <InvestmentSlider></InvestmentSlider>
    <h2>How much you should spend on what</h2>
    <CalculationResults 
      :toBtc="+rates[currencyKey].toBtc"
      :toEth="+rates[currencyKey].toEth"
      :selectedCurrency="selectedCurrency"
      :ratio="+ratio"
      :amount="+amount">
    </CalculationResults>

    <div v-if="selectedCurrency === 'USD'" class="update-time">
      Exchange rates last updated on {{ usdUpdatedForDisplay }}
    </div>
    <div v-else-if="selectedCurrency === 'EUR'" class="update-time">
      Exchange rates last updated on {{ eurUpdatedForDisplay }}
    </div>
    <div v-else-if="selectedCurrency === 'GBP'" class="update-time">
      Exchange rates last updated on {{ gbpUpdatedForDisplay }}
    </div>
  </div>
</template>

<style scoped>
  .update-time {
    font-size: 14px;
    margin-top: 2rem;
    text-align: right;
    opacity: .75;
  }
</style>
