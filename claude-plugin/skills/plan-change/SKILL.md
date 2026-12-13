---
name: plan-change
description: Before changing the database, find out what the change touches, what depends on it, how production uses it, and the risks. Use as /crux:plan-change <the change>.
argument-hint: <the change, for example "drop Device.PushToken">
disable-model-invocation: true
---

I plan this database change: $ARGUMENTS

Call Crux's `plan_change` with every table, column (`Table.Column`), view or procedure involved (call `search_objects` first if a name is not exact) and a few words saying what the change does.

Then tell me, briefly:
- what depends on them, in the database and (after searching for the names) in the application code;
- whether they are still used, and how big the tables are;
- the risks: code that would break, locks or rewrites of big tables, data that would be lost;
- a safe way to make the change, and when to run it.

Cite Crux's sources by their ids with their links. Do not write the migration until I say so; when I do, follow the loop in the database-changes skill.
