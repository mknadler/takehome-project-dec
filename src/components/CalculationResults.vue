<script setup lang="ts">
  import { defineProps } from 'vue'
  
  const props = defineProps<{
	  toBtc: Number,
	  toEth: Number,
	  selectedCurrency: Number,
	  ratio: Number,
	  amount: Number
	}>()
</script>

<template>
	{{(props.amount * props.ratio/100 * props.toBtc).toFixed(4)}} btc, 
  {{(props.amount * (100 - props.ratio)/100 * props.toEth).toFixed(4)}} eth
</template>