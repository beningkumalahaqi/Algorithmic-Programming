# Reusable Knowledge — Counting Matching Pairs

## 1. Scan and count

When a task asks how many items satisfy a condition, initialize a counter, inspect each item once, increment when it qualifies, and return the counter.

## 2. Check all relevant fields

For a pair or record, identify every position that could contain the target. In an undirected connection, either endpoint can match. Use a single combined condition when each item should count at most once.

## 3. Direct versus indirect relationships

A direct-link counting task asks whether the target appears in each listed pair. It does not require graph traversal: reachable computers beyond one listed link are not direct connections.

## 4. Complexity checklist

- One pass over `n` items gives O(n) time.
- A fixed number of local variables gives O(1) auxiliary space.
- Check the empty collection: a zero-initialized counter should be returned unchanged.
