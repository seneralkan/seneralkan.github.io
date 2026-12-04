---
title: AgentAwake
summary: macOS menu bar app that keeps the Mac awake, even with the lid closed, only while an AI coding agent is actually working.
stack: [Swift, SwiftUI, macOS, pmset]
year: 2026
repo: https://github.com/seneralkan/agent-awake
image: https://raw.githubusercontent.com/seneralkan/agent-awake/HEAD/docs/screenshot.png
imageAlt: AgentAwake menu bar panel showing sleep blocked while Claude and Cursor agents are working, with settings for the battery floor, notifications, launch at login and language
imageWidth: 340
imageHeight: 451
featured: true
order: 3
---

Start a long Claude Code or Codex run, close the laptop, and macOS goes to sleep. The agent freezes mid-task. `caffeinate` and keep-awake toggles don't help, because closing the lid triggers sleep regardless. `pmset disablesleep` is the only switch that covers the lid, and it is easy to forget to turn it back off.

AgentAwake flips that switch automatically, at the right moments.

## How it behaves

| Situation | Sleep |
|---|---|
| A Claude Code session is working on a prompt | blocked |
| Claude Code is open but waiting for you | normal |
| `codex`, `gemini`, `aider` or `opencode` running | blocked |
| On battery below your floor (10, 20 or 30 %) | normal, always wins |

- **Knows when the agent is working, not just open,** through optional Claude Code hooks.
- **Gives sleep back** 60 seconds after the last agent finishes.
- **Only reverts what it set.** If you enabled `disablesleep` yourself, it leaves it alone.
- **Crash-safe:** after a crash, the next launch restores sleep once no agents are running.
- **One password prompt:** a sudoers rule scoped to exactly `pmset -a disablesleep 0` and `1`.

Pure Swift and SwiftUI, no dependencies, no network access, no telemetry. Available in six languages.
