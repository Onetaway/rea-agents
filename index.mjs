import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const PACKAGE_ROOT = dirname(fileURLToPath(import.meta.url))
const SKILL_DIR = join(PACKAGE_ROOT, 'skills', 'reverse-engineer-anything')
const SKILL_FILE = join(SKILL_DIR, 'SKILL.md')
const REFERENCES_DIR = join(SKILL_DIR, 'references')

const DEFAULT_NAME = 'reverse-engineer-anything'
const DEFAULT_DESCRIPTION =
  'Reverse engineer native, managed, Electron/JavaScript, packaged, firmware, and browser targets with REA, and build agent environments (AgentEnv bundles) of web applications and Linux desktop apps.'

function parseSkillMarkdown(raw) {
  const normalized = raw.replace(/\r\n/g, '\n')
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!match) {
    return {
      name: DEFAULT_NAME,
      description: DEFAULT_DESCRIPTION,
      body: normalized.trim(),
    }
  }

  const frontmatter = match[1]
  const content = match[2].trim()
  let name = DEFAULT_NAME
  let description = DEFAULT_DESCRIPTION

  for (const line of frontmatter.split('\n')) {
    const kv = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.+)$/)
    if (!kv) continue
    const key = kv[1].trim()
    const value = kv[2].trim().replace(/^(['"])(.*)\1$/, '$2')
    if (key === 'name' && value) name = value
    if (key === 'description' && value) description = value
  }

  return { name, description, body: content }
}

export const main = {
  apply(ctx) {
    const raw = readFileSync(SKILL_FILE, 'utf8')
    const parsed = parseSkillMarkdown(raw)
    const body = [
      parsed.body,
      '',
      '## Bundled References Directory',
      '',
      `All reference guides linked above under \`references/\` are bundled locally at: \`${REFERENCES_DIR}\`.`,
    ].join('\n')

    ctx.skills.register({
      name: parsed.name,
      description: parsed.description,
      body,
    })
  },
}
