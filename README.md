# Praxis

A personal scheduling project for getting back on track after interruptions.

**Status: concept.** This repository contains the initial design only. There is no runnable implementation yet.

## First experiment

At 09:00, I have a 30-minute research session followed by 45 minutes of writing. A fixed meeting starts at 10:30. What should I do if an interruption delays my start until 09:25?

The first prototype will treat both activities as uninterrupted blocks and keep the meeting fixed. It should schedule research from 09:25 to 09:55, defer writing until after the meeting, and explain why: only 35 minutes remain before the meeting.

## How I'll evaluate it

Compare a fixed agenda with a scheduler that replans after each interruption. Use the same simulated delays for both and measure completed work, missed deadlines and schedule changes. Check that no activity overlaps a fixed appointment or starts before its prerequisites finish.
