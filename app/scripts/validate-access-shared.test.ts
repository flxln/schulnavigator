import { describe, expect, it } from 'vitest'
import {
  FEST_DEV_TOKEN,
  HEFT_DEV_TOKEN,
} from '../lib/access-token-constants.mjs'
import { assertDemoTokensSeparate } from '../scripts/validate-access-shared.mjs'

describe('assertDemoTokensSeparate', () => {
  it('akzeptiert Demo-Token ohne Schul-Token', () => {
    const tokens = [
      { token: 'demo-test-only-abc', mode: 'heft' as const, expiresAt: '2099-12-31' },
    ]
    expect(() => assertDemoTokensSeparate(tokens)).not.toThrow()
  })

  it('lehnt Schul-Entry-Token ab', () => {
    for (const token of [FEST_DEV_TOKEN, HEFT_DEV_TOKEN]) {
      const tokens = [{ token, mode: 'heft' as const, expiresAt: '2099-12-31' }]
      expect(() => assertDemoTokensSeparate(tokens)).toThrow(/Schul-Instanz/)
    }
  })
})