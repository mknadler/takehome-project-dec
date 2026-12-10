<script setup lang="ts">
  import { defineProps } from 'vue'
  
  const props = defineProps<{
	  toBtc: number,
	  toEth: number,
	  selectedCurrency: string,
	  ratio: number,
	  amount: number
	}>()

	 const displayedAmount = (rawAmount: number) => {
  	return new Intl.NumberFormat("en-US", { style: "currency", currency: props.selectedCurrency}).format(+rawAmount)
  }
</script>

<template>
	<div class="results">
		<div class="result result--btc">
			<span class="result__crypto" :class="{ 'result--nil': props.ratio === 0 }"><strong>{{(props.amount * props.ratio/100 * props.toBtc).toFixed(4)}}</strong> BTC</span>
			<span class="result__non-crypto">{{displayedAmount(props.amount * props.ratio/100)}}</span>
		</div>
		<div class="result result--eth">
			<span class="result__crypto" :class="{ 'result--nil': props.ratio === 100 }"><strong>{{(props.amount * (100 - props.ratio)/100 * props.toEth).toFixed(4)}}</strong> ETH</span>
			<span class="result__non-crypto">{{displayedAmount(props.amount * (100 - props.ratio)/100)}}</span>
		</div>
	</div>
</template>

<style scoped>
	strong {
		font-weight: bold;
	}
	.results {
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 1rem;
	}
	.result {
		display: flex;
		flex-direction: column;
		&:last-child {
			align-items: flex-end;
			flex-grow: 1;
		}
	}
	.result__crypto {
		font-size: 24px;
	}
	.result--btc .result__crypto {
		color: var(--color-accent-1);
	}
	.result--eth .result__crypto {
		color: var(--color-accent-2);
	}
	.result--nil {
		opacity: .5;
	}
</style>