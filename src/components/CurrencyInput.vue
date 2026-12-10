<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'
  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore'

  const currencyTypeStore = useCurrencyTypeStore()
  const investableQuantityStore = useInvestableQuantityStore()
  const { currencyOptions, selectedCurrency } = storeToRefs(currencyTypeStore)
  const { amount } = storeToRefs(investableQuantityStore)

  console.log("Selected currency", selectedCurrency.value)

  const displayedAmount = computed(() => {
  	// For the purposes of this takehome I'm leaving this as en-US but in the real world I'd add some check for locale and/or expect currency display style to be a user profile sort of setting. I did check that it works with other currencies.
  	return new Intl.NumberFormat("en-US", { currency: selectedCurrency.value}).format(amount.value)
  })

  const handleValueChange = (e) => {
    let initialValue = e.srcElement.value;
    let hasCents = false;
    // Check for decimals or commas (e.g. cents, eurocents, anglocents (aka pence))
    if (initialValue.length >= 4 && initialValue.at(-3).match(/[\.,]/)) {
    	hasCents = true;
    }
    let parsedVal = initialValue.replace(/\D/g, '');
    if (hasCents) {
    	parsedVal = +parsedVal/100;
    }
    amount.value = parsedVal;
  }

  // Disallow users from claiming they have 1a23čkę dollars
  const handleValueAttemptedChange = (e) => {
    if (!e.data) { return; }

    const digits = /\d/;
    // euro number format can be like `1 500,45` or `1.500,45` or a few others probably
    const allowedSeparators = /[\., ]/

    if (!e.data.match(digits) && !e.data.match(allowedSeparators)) { 
      e.preventDefault(); 
    }
  }
</script>

<template>
  <label class="form-field form-field--labelled">
    <span>Investable assets</span>
    <input 
      type="text"
      inputmode="decimal"
      :value="displayedAmount"
      @blur="handleValueChange"
      @beforeinput="handleValueAttemptedChange"
    />
  </label>
</template>

<style scoped>
  .currency-input {
    display: flex;
    margin: 1rem 0;
    flex-direction: column;
  }
  span {
 		font-style: italic;
 		opacity: .85;
 		cursor: pointer;
  }
  input {
  	height: var(--input-height);
  	appearance: none;
  	-webkit-appearance: none;
  	height: 3rem;
  	font-size: 18px;
  	font-family: "Iosevka";
  	padding-left: .5rem;
  	border: 2px solid var(--color-border);
  	border-top-right-radius: 4px;
  	border-bottom-right-radius: 4px;
  	border-left: 1px;
  	cursor: pointer;
  }
</style>
