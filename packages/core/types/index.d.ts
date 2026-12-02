/** An offer and how many more turn starts it outlives. */
export type Clip = { text: string; turns: number }

/** The `! <command>`s on offer to copy, each with its bang and the turns it has left. */
export type Clips = Clip[]

declare module 'claude-code' {
  interface PluginState {
    tt: {
      /** Offers still up; each turn start takes one turn off every offer. */
      clips: Clips
    }
  }
}
