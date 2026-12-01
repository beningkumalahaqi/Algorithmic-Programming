# Reusable Knowledge — Stable Grouping with a Threshold

> Entry from solving `scoresByTarget` (2026-12-01). Problem-agnostic lessons for partitioning a sequence.

## 1. Classify each item once

When every input item belongs to one of two groups based on a condition, traverse once and send each item to its matching group. This takes O(n) time and avoids rescanning the input.

## 2. Preserve relative order

If order within groups matters, process the input from left to right and append each item to its destination. This keeps the original relative order automatically. Repeated values are preserved because each occurrence is appended separately.

## 3. Treat boundary words as operator choices

Translate “at least” to `>=`; translate “greater than” to `>`. Test equality explicitly because it distinguishes the inclusive and strict rules.

## 4. Keep the result shape consistent

Initialize every required output group before the loop. Then a group with no matches remains an empty array, and empty input naturally returns all required empty groups.

## 5. Checklist

- Does each item go into exactly one group?
- Does the comparison match the equality rule?
- Is processing order preserved where required?
- Are duplicates retained?
- Are all output groups returned even when empty?
