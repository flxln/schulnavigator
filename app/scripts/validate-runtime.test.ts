import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  FEST_DEV_TOKEN,
  HEFT_DEV_TOKEN,
} from '../lib/access-token-constants.mjs'

const appRoot = join(dirname(fileURLToPath(import.meta.url)), '..')

function runValidateRuntime(env: Record<string, string>) {
  return spawnSync(process.execPath, ['scripts/validate-runtime.mjs'], {
    cwd: appRoot,
    env,
    encoding: 'utf8',
  })
}

function baseEnv(overrides: Record<string, string>): Record<string, string> {
  return {
    NODE_ENV: 'production',
    PATH: process.env.PATH ?? '',
    ...overrides,
  }
}

describe('validate-runtime.mjs', () => {
  it('beendet mit Exit 1, wenn die Demo Schul-Token in SN_ACCESS_TOKENS hat', () => {
    const tokens = JSON.stringify([
      { token: FEST_DEV_TOKEN, mode: 'fest', expiresAt: '2099-12-31' },
    ])
    const result = runValidateRuntime(
      baseEnv({
        SN_INSTANCE: 'demo',
        SN_ACCESS_TOKENS: tokens,
      }),
    )
    expect(result.status).toBe(1)
    expect(result.stderr).toMatch(/Schul-Instanz/)
  })

  it('startet die Demo mit fremden Token durch', () => {
    const tokens = JSON.stringify([
      { token: 'demo-runtime-test-xyz', mode: 'heft', expiresAt: '2099-12-31' },
    ])
    const result = runValidateRuntime(
      baseEnv({
        SN_INSTANCE: 'demo',
        SN_ACCESS_TOKENS: tokens,
      }),
    )
    expect(result.status).toBe(0)
    expect(result.stdout).toContain('validate:runtime OK')
  })

  it('überspringt den Guard bei SN_ACCESS_MODE=open', () => {
    const tokens = JSON.stringify([
      { token: HEFT_DEV_TOKEN, mode: 'heft', expiresAt: '2099-12-31' },
    ])
    const result = runValidateRuntime(
      baseEnv({
        SN_INSTANCE: 'demo',
        SN_ACCESS_MODE: 'open',
        SN_ACCESS_TOKENS: tokens,
      }),
    )
    expect(result.status).toBe(0)
    expect(result.stdout).toContain('SN_ACCESS_MODE=open')
  })
})