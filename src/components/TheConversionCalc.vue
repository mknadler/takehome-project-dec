<script setup lang="ts">
  defineProps<{}>()
  import { watch, ref, computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useQuery, useQueryCache } from '@pinia/colada'
  import InvestableInputGroup from '@/components/InvestableInputGroup.vue'
  import InvestmentSlider from '@/components/InvestmentSlider.vue'

  // Stores
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore' 

  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore' 
  import { useInvestmentRatioStore } from '@/stores/investmentRatioStore'
  // Queries
  import { useUsdRateQuery, useEurRateQuery, useGbpRateQuery } from '@/queries/rates';

  const currencyTypeStore = useCurrencyTypeStore()
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)
  

  const investableQuantityStore = useInvestableQuantityStore()
  const investmentRatioStore = useInvestmentRatioStore();
  const { ratio } = storeToRefs(investmentRatioStore);



  const { data: usdRateData, status: usdRateStatus, asyncStatus: usdAsyncStatus } = useUsdRateQuery()
  const { data: eurRateData, status: eurRateStatus, asyncStatus: eurAsyncStatus } = useEurRateQuery()
  const { data: gbpRateData, status: gbpRateStatus, asyncStatus: gbpAsyncStatus } = useGbpRateQuery()

  const queryCache = useQueryCache()

  const { amount } = storeToRefs(investableQuantityStore)

  const usdToEth = ref(0)
  const usdToBtc = ref(0)
  const eurToEth = ref(0)
  const eurToBtc = ref(0)
  const gbpToEth = ref(0)
  const gbpToBtc = ref(0)


  const btcSplit = ref(.70);

  const usdUpdatedAt = ref(0)
  const eurUpdatedAt = ref(0)
  const gbpUpdatedAt = ref(0)
  const initialNow = new Date();

  const usdUpdatedAtString = computed(() => {
    if (usdUpdatedAt && usdUpdatedAt !== 0) {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }).format(usdUpdatedAt.value)
    }
  })
  const eurUpdatedAtString = computed(() => {
    if (eurUpdatedAt && eurUpdatedAt !== 0) {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }).format(eurUpdatedAt.value)
    }
  })
  const gbpUpdatedAtString = computed(() => {
    if (gbpUpdatedAt && gbpUpdatedAt !== 0) {
      return new Intl.DateTimeFormat("en-US", {
        dateStyle: "full",
        timeStyle: "long",
      }).format(gbpUpdatedAt.value)
    }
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
    Updated at: {{ usdUpdatedAtString }}
    status: {{ usdRateStatus }}
    {{ gbpRateStatus }} {{ eurRateStatus }}

    <h2>USD</h2>
    Updated at: {{usdUpdatedAtString}}<br/>
    to ETH: {{usdToEth}}, dollars per ETH: {{(1/usdToEth).toFixed(2)}}<br/> 
    to BTC: {{usdToBtc}}, dollars per Btc: {{(1/usdToBtc).toFixed(2)}}<br/>

    with {{amount}}: {{(amount * .7 * usdToBtc).toFixed(5)}} btc, {{(amount * .3 * usdToEth).toFixed(5)}} eth 

    <h2>EUR</h2>
    Updated at: {{eurUpdatedAtString}}<br/>
    to ETH: {{eurToEth}}<br/>
    to BTC: {{eurToBtc}}<br/>

    <h2>GBP</h2>
    Updated at: {{gbpUpdatedAtString}}<br/>
    to ETH: {{gbpToEth}}<br/>
    to BTC: {{gbpToBtc}}<br/>

    amt: {{ amount }}
  </div>
  <InvestableInputGroup></InvestableInputGroup>
  <InvestmentSlider></InvestmentSlider>
      to ETH: {{usdToEth}}, dollars per ETH: {{(1/usdToEth).toFixed(2)}}<br/> 
    to BTC: {{usdToBtc}}, dollars per Btc: {{(1/usdToBtc).toFixed(2)}}<br/>

    with {{amount}}: {{(amount * ratio/100 * usdToBtc).toFixed(5)}} btc, {{(amount * (100-ratio)/100 * usdToEth).toFixed(5)}} eth
    <div></div>
</template>

<style scoped></style>
