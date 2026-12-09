<script setup lang="ts">
	import { storeToRefs } from 'pinia';
	import { ref } from 'vue';
	import { useInvestmentRatioStore } from '@/stores/investmentRatioStore'
	const investmentRatioStore = useInvestmentRatioStore();
	const { ratio } = storeToRefs(investmentRatioStore);

	const handleChangeBtc = (e) => {
		ratio.value = +e.target.value;
	}
	const handleChangeEth = (e) => {
		ratio.value = 100 - +e.target.value;
	}
	const handleChangeSlider = (e) => {
		ratio.value = 100 - +e.target.value;
	}
	const handlePercentAttemptedChange = (e) => {
		if (!e.data) { return; }
		if (!Number.isInteger(+e.data) || +e.data < 0 || +e.data > 100) {
			e.preventDefault();
		}
	}
</script>
<template>
	<span>How do you want to split your investment?</span>
	ratio: {{ratio}}
	<div class="investment-slider-group">
		<div class="investment-slider-group__numbers">
			<label>
				<input type="number" v-bind:value="ratio" @beforeinput="handlePercentAttemptedChange" @input="handleChangeBtc" min="0" max="100" />
				<span>% BTC</span>
			</label>
			<label>
				<input type="number" v-bind:value="100 - ratio" @beforeinput="handlePercentAttemptedChange" @input="handleChangeEth" min="0" max="100" />
				<span>% ETH</span>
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
		-webkit-appearance: none;
		background: gray;
		color: white;
		border-radius: 4px;
		height: 3rem;
		text-align: center;
		font-size: 18px;
	}
	input[type="range"] {
		inline-size: 100%;
		block-size: 1.5rem;
		cursor: pointer;
	}
	input[type="range"]:focus-visible {
		outline: 4px solid orange;
		outline-offset: 4px;
	}
	input[type="range"] {
		-webkit-appearance: none;
	}

	/* Webkit styles */
	input[type='range']::-webkit-slider-runnable-track {
	  -webkit-appearance: none;
	  height: 3rem;
	  border-radius: 0.75rem;
	  background: #b5d8ff;
	}
	input[type=range]::-webkit-slider-thumb {
	  -webkit-appearance: none;
	  height: 3rem;
	  width: 3rem;
	  border-radius: .75rem;
	  background: #ffffff;
	  cursor: pointer;
	  margin-top: 0;
	}

	input[type=range]:active::-webkit-slider-thumb {
		cursor: grabbing;
	}

	/* FF styles */
	input[type=range]::-moz-range-track {
	  -webkit-appearance: none;
	  height: 3rem;
	  border-radius: 0.75rem;
	  background: #b5d8ff;
	}
	input[type=range]::-moz-range-progress {
	  background: #1e3650;
	  height: 3rem;
	  border-radius: 0.75rem 0 0 0.75rem;
	}
	input[type=range]::-moz-range-thumb {
	  -webkit-appearance: none;
	  height: 3rem;
	  width: 3rem;
	  border-radius: 0.75rem;
	  background: #ffffff;
	  cursor: pointer;
	  margin-top: -14px; 
	}

	/* MS styles */
	input[type=range]::-ms-track {
	  -webkit-appearance: none;
	  height: 3rem;
	  border-radius: 0.75rem;
	  background: #b5d8ff;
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
	  background: #ffffff;
	  cursor: pointer;
	  margin-top: -14px;
	}

</style>