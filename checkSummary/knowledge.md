# Reusable Knowledge — Counting Categories

> General pattern: count occurrences from a small, known set of categories.

## 1. Use one counter per category

Initialize a counter for every category, then inspect each input item and increment its corresponding counter. This is useful for tallying statuses, votes, labels, or outcomes.

## 2. Initialize counts to zero

Zero is the natural starting count. Initializing every category up front also ensures the returned summary contains categories that did not occur, and gives the right answer for empty input.

## 3. Match fallback logic to the input contract

A final `else` can represent the last category when the input is guaranteed to contain only known values. If unexpected values are possible, handle them explicitly rather than silently counting them as that category.

## 4. Complexity

For `n` entries and a fixed number of categories, a single traversal takes O(n) time and the counters use O(1) auxiliary space.

## 5. Checklist

1. Are all category counters initialized?
2. Does every valid item increment exactly one counter?
3. Does the fallback branch match the stated input guarantee?
4. Does the output include categories with zero occurrences?
