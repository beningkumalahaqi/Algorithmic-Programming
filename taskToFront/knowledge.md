# Reusable Knowledge — Moving an Array Element by Index

> Entry from solving `taskToFront` (2026-12-01). Problem-agnostic lessons.

## 1. Select by position when values can repeat

If a task asks to move one occurrence and duplicates are allowed, use the given index. Searching for a matching value may select the wrong occurrence.

## 2. Split around the selected item

For an item at position `i`, the prefix is the portion from the start up to (excluding) `i`; the suffix starts at `i + 1`. Keeping these groups in order preserves every unselected item's relative position.

## 3. Build a new flat array

An array literal can place the selected item first, then spread the prefix and suffix into the result. Without spreading, the slices would be nested arrays rather than individual elements.

## 4. Check boundaries

- At index `0`, there is no movement.
- At the final index, the suffix is empty.
- With duplicates, verify that the occurrence at the requested index moved.
- For a one-element array, index `0` is the only valid position.
