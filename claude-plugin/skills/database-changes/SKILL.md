---
name: database-changes
description: How to change a SQL Server or PostgreSQL database through code with Crux. Use whenever a task adds, changes, renames or drops a table, column, index, view, procedure or function, writes a migration script, or changes application code that reads or writes a table whose shape is changing.
---

# Changing the database with Crux

Crux knows this repository's database: its history (why and when each object came to be, with sources), what depends on what, and, when production is connected in Crux or a `crux-production.json` snapshot is committed, how production uses it. You write the code; Crux checks it. Crux never writes files.

## The loop

1. **Plan.** Before writing anything, call `plan_change` with every table, column (`Table.Column`), view or procedure the change touches, and a few words saying what the change does. Use `search_objects` first if a name is not exact. Tell the user what depends on them, whether they are still used, and the risks it lists, before going on. If it says to search the application code for a name, do that too. Crux reads the application's C# only when the user has turned on its app-code check: then `plan_change` lists the C# calls to the procedures the change touches. If Crux says the check is off, search the application code yourself, and tell the user that only they can turn it on.
2. **Prepare.** Call `prepare_migration` with a short summary. Create the script at the exact path it gives, in the style it describes (guards, brackets, batches, naming). Never edit a migration that is already merged; add a new one.
3. **Write** the script, and the application code that goes with it. Change every view, procedure, function and trigger that `plan_change` said would break, in the same script. `plan_change` gives each one's current definition and every file that defines it: start from that text, not an older version found in the migrations, and change the other files it names (such as a schema project's copy) to match.
4. **Try.** Call `try_migration`. It reads every new or changed migration file (uncommitted ones too) against the history and production, and runs the new ones in Crux's sandbox. Fix what it reports and call it again until it reports no problems. An error at a `.cs` line is application code the script breaks: change that code in the same change, or the script so it does not break it. It also runs the views and read-only procedures the change reaches before it and after it, when the sandbox has rows. Pass `compare: true` when the change edits a view or function, removes or changes a column, or changes data: Crux then makes rows to compare on if there are none. When one the change does not edit gives different results, decide whether that was the point of the change. If it was not, fix the script. If it was, or you cannot tell, tell the user which ones differ and how; never pass over it. Pass `rehearse: true` when a table is big, to see how long the script takes and what it blocks at production's size.

Crux's hooks also read each script you edit and, before you finish, run the session's scripts in the sandbox. Treat what they report like a failing test: fix it.

## Saying what you found

- Cite Crux's sources by their ids, such as [P3] or [M12], with the links it gives. Do not state reasons the sources do not give.
- Give the user the quietest time to run the change when Crux knows it.
- Never drop or rename something without `plan_change` first, even if it looks unused.
