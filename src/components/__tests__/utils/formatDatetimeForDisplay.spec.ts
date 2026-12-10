import { describe, it, expect } from 'vitest'

import { formatDatetimeForDisplay } from '@/utils/formatDatetimeForDisplay'

describe('formatDatetimeForDisplay', () => {
	it('Returns a date in the intended format', () => {
		const datetimeInput = 1796928639190;
		const datetimeOutput =  formatDatetimeForDisplay(datetimeInput) 
		expect(datetimeOutput).toBe("Thursday, December 10, 2026 at 1:50:39 PM EST") 
	});
})