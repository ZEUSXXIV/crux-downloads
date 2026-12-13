---
name: check
description: Check the migration scripts written on this branch, committed or not, the way CI will check them after the push. Use as /crux:check.
argument-hint: "[rehearse]"
disable-model-invocation: true
---

Call Crux's `try_migration`. It checks every migration file that is new or changed since this branch left the main branch, committed or not, and runs the new ones in Crux's sandbox.

Report errors first, then warnings, each with the script, the line and what to do about it. Then say plainly whether the branch is ready to push. If I asked to rehearse ($ARGUMENTS), call it with `rehearse: true` and give the estimated time at production's size and what it blocks.
