import type { Clip } from '../types'

const MAX_OFFERS = 3
const SHOWN_CHARS = 40
/** Offers a session may leave uncopied before it goes quiet. */
export const IGNORED_LIMIT = 3
/** How long a quiet session stays quiet before one probe offer, so a copy can still reset it. */
export const QUIET_MS = 30 * 60 * 1000
/** Apart enough that a clipboard manager records each write as its own entry. */
export const COPY_ALL_GAP_MS = 400

/** The command after a leading `! `, or `null` when `text` does not open with one. A `tight`
 * line, in a shell fence, may drop the space: `!sudo apt upgrade`. */
function bang(text: string, tight = false): string | null {
  const line = text.trimStart()
  const opens = line.startsWith('! ') || (tight && /^![a-z~./]/.test(line))
  return (opens && line.slice(1).trim()) || null
}

/** Fence languages whose lines are shell. */
const SHELL_FENCES = new Set(['', 'sh', 'bash', 'zsh', 'shell', 'console', 'text'])

/** `! git branch -D …` or `! ssh-copy-id <host>`: not spelled out, so a paste cannot run it. */
const elided = (command: string): boolean => /…|(^|\s)\.\.\.(\s|$)|<[A-Za-z][\w-]*>/.test(command)

/** The first three items with distinct keys, in order. */
function firstDistinct<T>(items: T[], key: (item: T) => string): T[] {
  const out: T[] = []
  for (const item of items) {
    if (out.length < MAX_OFFERS && !out.some(o => key(o) === key(item))) out.push(item)
  }
  return out
}

/** The `! <command>`s the answer hands the user, in order, deduplicated, at most three: a
 * line or inline code span opening with `! `, a trailing `\` continuing it. Each keeps its
 * `! `, so a paste into the prompt runs it in bash mode. */
export function offers(answer: string): string[] {
  const found: string[] = []
  const lines = answer.split('\n')
  let fence: string | null = null
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!.trim()
    if (line.startsWith('```') || line.startsWith('~~~')) {
      fence = fence === null ? line.slice(3).trim().toLowerCase() : null
      continue
    }
    let command = bang(line, fence !== null && SHELL_FENCES.has(fence))
    if (command) {
      while (command.endsWith('\\') && i + 1 < lines.length) command += `\n${lines[++i]!.trimEnd()}`
      found.push(command)
    } else {
      found.push(...line.split('`').filter((_, n) => n % 2 === 1).flatMap(span => bang(span) ?? []))
    }
  }
  const runnable = found.filter(command => !elided(command)).map(command => `! ${command.trimEnd()}`)
  return firstDistinct(runnable, text => text)
}

/** A turn started: each offer has one turn fewer, and a spent one goes. */
export const aged = (clips: Clip[]): Clip[] =>
  clips.map(clip => ({ ...clip, turns: clip.turns - 1 })).filter(clip => clip.turns > 0)

/** A new answer's offers (the nth lasts n turns) lead the older ones still alive. */
export const merged = (found: string[], older: Clip[]): Clip[] =>
  firstDistinct([...found.map((text, i) => ({ text, turns: i + 1 })), ...older], clip => clip.text)

/** The offer flattened to one band row. */
export const clipLine = (offer: string): string => offer.trim().replace(/\s+/g, ' ')

/** The same, cut short for the toast. */
export function clipShown(offer: string): string {
  const line = clipLine(offer)
  return line.length > SHOWN_CHARS ? `${line.slice(0, SHOWN_CHARS - 1)}…` : line
}

/** Offers this session left uncopied, and when the last one went up. */
export type Ignored = { offers: number; lastMs: number }

export function quiet(ignored: Ignored, nowMs: number): boolean {
  return ignored.offers >= IGNORED_LIMIT && nowMs - ignored.lastMs < QUIET_MS
}
