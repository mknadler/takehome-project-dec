import { describe, it, expect, beforeEach } from 'vitest'

import { setActivePinia, createPinia } from 'pinia'
import { useCurrencyTypeStore } from '@/stores/currencyTypeStore'

describe('Investable Quantity Store', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('defaults to USD', () => {
		const currencyType = useCurrencyTypeStore()
		expect(currencyType.selectedCurrency).toBe('USD') 
	});
})