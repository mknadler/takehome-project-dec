import { describe, it, expect, beforeEach } from 'vitest'

import { setActivePinia, createPinia } from 'pinia'
import { useInvestableQuantityStore } from '@/stores/investableQuantityStore'

describe('Investable Quantity Store', () => {
	beforeEach(() => {
		setActivePinia(createPinia())
	})

	it('defaults to $1,000', () => {
		const investableStore = useInvestableQuantityStore()
		expect(investableStore.amount).toBe(1000) 
	});
})