<script setup lang="ts">
  import { computed } from 'vue'
  import { storeToRefs } from 'pinia'
  import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'
  import { useInvestableQuantityStore } from '@/stores/investableQuantityStore'

  const currencyTypeStore = useCurrencyTypeStore()
  const investableQuantityStore = useInvestableQuantityStore()
  const { selectedCurrency } = storeToRefs(currencyTypeStore)
  const { amount } = storeToRefs(investableQuantityStore)

  const displayedAmount = computed(() => {
  	// For the purposes of this takehome I'm leaving this as en-US but in the real world I'd add some check for locale and/or expect currency display style to be a user profile sort of setting. I did check that it works with other currencies.
  	return new Intl.NumberFormat("en-US", { currency: selectedCurrency.value}).format(+amount.value)
  })

  // This is the single part of the project that has the most bugs that I'm aware of;
  // mostly around edge case handling that I simply don't have the time on this takehome to address
  // It mostly handles cents well, but can get snagged on some complexities of non-US formatting that
  // I imagine in the real world are best served by having, as mentioned with displayedAmount, some sort of
  // reckoning as a user setting about how you want to display currency-related numbers.
  const handleValueChange = (e: KeyboardEvent | FocusEvent) => {
  	const target = e.target as HTMLInputElement;
    const initialValue = target.value;
    let centsDivisor = 1;
    // Check for decimals or commas (e.g. cents, eurocents, anglocents (aka pence))
    if (initialValue.length >= 4 && initialValue.at(-3)?.match(/[.,]/)) {
    	centsDivisor = 100;
    }
    // Catch "I have 50.000,5 dollars", too
    if (initialValue.length >= 3 && initialValue.at(-2)?.match(/[.,]/)) {
    	centsDivisor = 10;
    }
    const strippedVal: string = initialValue.replace(/\D/g, '');
    const strippedValAsNum: number = +strippedVal;
    const updatedVal = strippedValAsNum / centsDivisor;
    amount.value = updatedVal;
  }

  // Disallow users from claiming they have 1a23čkę dollars
  const handleValueAttemptedChange = (e: InputEvent) => {
    if (e instanceof InputEvent && !e.data) { return; }

    const digits = /\d/;
    // euro number format can be like `1 500,45` or `1.500,45` or a few others probably
    const allowedSeparators = /[., ]/

    if (!e.data?.match(digits) && !e.data?.match(allowedSeparators)) { 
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
      @keydown.enter="handleValueChange"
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
