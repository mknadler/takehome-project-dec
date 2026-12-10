<script setup lang="ts">
  import { defineProps } from 'vue'
  
  const props = defineProps<{
	  toBtc: number,
	  toEth: number,
	  selectedCurrency: String,
	  ratio: number,
	  amount: number
	}>()
</script>

<template>
	{{(props.amount * props.ratio/100 * props.toBtc).toFixed(4)}} btc, 
  {{(props.amount * (100 - props.ratio)/100 * props.toEth).toFixed(4)}} eth
</template>