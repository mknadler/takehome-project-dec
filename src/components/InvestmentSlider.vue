<script setup lang="ts">
	import { storeToRefs } from 'pinia';
	import { ref } from 'vue';
	import { useInvestmentRatioStore } from '@/stores/investmentRatioStore'
	const investmentRatioStore = useInvestmentRatioStore();
	const { ratio } = storeToRefs(investmentRatioStore);

	const handleChangeBtc = (e: InputEvent) => {
		let eventTarget = (e.target as HTMLInputElement);
		if (!eventTarget) return;
		let val = +(eventTarget.value)
		if (eventTarget.value > 100) val = 100
		if (eventTarget.value < 0) val = 0
		ratio.value = val;
	}
	const handleChangeEth = (e: InputEvent) => {
		let eventTarget = (e.target as HTMLInputElement);
		if (!eventTarget) return;
		let val = +(eventTarget.value)
		if (eventTarget.value > 100) val = 100
		if (eventTarget.value < 0) val = 0
		ratio.value = 100 - val;
	}
	const handleNumberType = (e: InputEvent) => {
		console.log("etype")
	}
	const handleChangeSlider = (e: InputEvent) => {
		ratio.value = 100 - +(e.target as HTMLInputElement)?.value;
	}
	const handlePercentAttemptedChange = (e: InputEvent) => {
		if (!e.data) { return; }
		if (!Number.isInteger(+e.data)) {
			e.preventDefault();
		}
	}
</script>
<template>
	<h2>How much in Bitcoin, how much in Ether?</h2>
	<div class="investment-slider-group">
		<div class="investment-slider-group__numbers">
			<label>
				<input 
					type="number" 
					v-bind:value="ratio"
					@beforeinput="handlePercentAttemptedChange"
					@input="handleChangeBtc"
					min="0" 
					max="100" 
				/>
				<span>% as BTC</span>
			</label>
			<label>
				<input 
					type="number"
					v-bind:value="100 - ratio"
					@beforeinput="handlePercentAttemptedChange"
					@input="handleChangeEth"
					min="0"
					max="100" 
				/>
				<span>% as ETH</span>
			</label>
		</div>
		<div class="investment-slider-group__range">
			<input type="range" id="investment-ratio-slider" min="0" max="100" step="1" v-bind:value="100-ratio" @input="handleChangeSlider"/>
		</div>
	</div>
</template>

<style scoped>

	.investment-slider-group {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.investment-slider-group__range {
		display: flex;
		align-items: center;
		gap: .25rem;
	}
	.investment-slider-group__numbers {
		display: flex;
		justify-content: space-between;
		label {
			display: flex;
			justify-content: flex-start;
			align-items: baseline;
			flex-direction: column;
		}
	}

	input[type="number"] {
		display: block;
		appearance: none;
		-webkit-appearance: none;
		background: var(--color-input-bg);
		border: 2px solid var(--color-border);
		border-radius: 4px;
		color: white;
		border-radius: 4px;
		height: 3rem;
		text-align: center;
		font-size: 24px;
		font-family: "Iosevka";
	}

	input[type="range"] {
		inline-size: 100%;
		block-size: 2rem;
		cursor: pointer;
		-webkit-appearance: none;
	}
	input[type="range"]:focus-visible {
		outline: 4px solid orange;
		outline-offset: 4px;
	}

	/* Webkit styles */
	input[type='range']::-webkit-slider-runnable-track {
	  -webkit-appearance: none;
	  height: 2rem;
	  width: 3rem;
	  border-radius: 0.75rem;
	  background: var(--color-input-bg);
	  z-index: 2;
	}
	input[type=range]::-webkit-slider-thumb {
	  -webkit-appearance: none;
	  height: 2.5rem;
	  width: 2.5rem;
	  border-radius: 8px;
	  background: var(--color-accent-2);
	  cursor: pointer;
	  margin-top: -.25rem;
	  z-index: 3;
	}

	input[type=range]:active::-webkit-slider-thumb {
		cursor: grabbing;
	}

	/* FF styles */
	input[type=range]::-moz-range-track {
	  -webkit-appearance: none;
	  height: 2rem;
	  border-radius: 0.75rem;
	  background: var(--color-input-bg);
	  z-index: 2;
	}

	input[type=range]::-moz-range-thumb {
	  -webkit-appearance: none;
	  height: 2rem;
	  width: 2rem;
	  border-radius: 8px;
	  background: var(--color-accent-2);
	  cursor: pointer;
	  margin-top: -.25rem;
	  z-index: 3;
	}

	input[type=range]:hover::-moz-range-thumb,
	input[type=range]:focus::-moz-range-thumb {
		z-index: 3;
	}

	input[type=range]

	/* IE styles */
	input[type=range]::-ms-track {
	  -webkit-appearance: none;
	  height: 3rem;
	  border-radius: 0.75rem;
	  background: var(--color-input-bg);
	  color: transparent;
	  border: 0;
	}
	input[type='range']::-ms-fill-lower {
	  background: #1e3650;
	  border-radius: 0.75rem 0 0 0.75rem;
	}
	input[type=range]::-ms-thumb {
	  height: 3rem;
	  width: 3rem;
	  border-radius: 0.75rem;
	  background: var(--color-accent-2);
	  cursor: pointer;
	  margin-top: -14px;
	}

</style>