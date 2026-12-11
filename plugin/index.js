import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

/** Cordis plugin name. */
export const name = 'plain-language'
/** Service required by the bundled skill provider. */
export const inject = ['skills']

const PROVIDER_NAME = 'plain-language'
const SKILL_NAME = 'plain-language'
/** Matches BUNDLED_SKILL_RANK, so a user or project skill of the same name still wins. */
const RANK = 600
const BODY_URL = new URL('./assets/plain-language.md', import.meta.url)
const RESOURCE_BASE = {
  kind: 'directory',
  path: fileURLToPath(new URL('./assets/', import.meta.url)),
}

const DESCRIPTION =
  'Answer in plain language a non-technical reader can act on: lead with the next step, define a term inline the first time, one action per numbered step, and keep code, commands, paths, error text, and on-screen labels verbatim. Use when the reader says they are new to this, asks for plain words or a simpler explanation, says they did not understand, or needs step-by-step help with setup, an error, or a user interface.'

const CANDIDATE = {
  name: SKILL_NAME,
  description: DESCRIPTION,
  whenToUse:
    'The reader calls themselves a beginner or non-technical, asks for plain language, says they did not understand, or needs to follow setup, error, or interface instructions one step at a time.',
  invocation: { modelInvocable: true, userInvocable: true },
  provider: PROVIDER_NAME,
  source: 'bundled',
  resourceBase: RESOURCE_BASE,
  rank: RANK,
  locator: BODY_URL,
}

const provider = {
  name: PROVIDER_NAME,
  list: () => Promise.resolve([CANDIDATE]),
  async get() {
    return {
      name: CANDIDATE.name,
      description: CANDIDATE.description,
      whenToUse: CANDIDATE.whenToUse,
      invocation: CANDIDATE.invocation,
      provider: CANDIDATE.provider,
      source: CANDIDATE.source,
      resourceBase: RESOURCE_BASE,
      content: await readFile(BODY_URL, 'utf8'),
    }
  },
}

/**
 * Register the bundled `plain-language` skill provider on `ctx.skills`.
 * @param ctx - owning Cordis context.
 */
export function apply(ctx) {
  ctx.skills.registerProvider(() => provider)
}
