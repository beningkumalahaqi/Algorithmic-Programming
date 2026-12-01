# scoresByTarget — Separate Scores by Target

> Solution record · Language: JavaScript · Verified with Node.js on 2026-12-01

## 1. Problem Overview

Partition a list of scores into scores that meet a target and scores below it. Return both groups as `[reached, below]`.

## 2. Requirements and Constraints

- `scores` contains 0 to 20 whole numbers from 0 to 100; duplicates may occur.
- `target` is a whole number from 0 to 100.
- Scores equal to the target belong in `reached`.
- Preserve original order within both groups; retain duplicates.
- Empty groups remain present; empty input returns `[[], []]`.

## 3. Problem Analysis

Each input score independently belongs in exactly one output group. The inclusive boundary matters: equality counts as reached. Appending each score as it is encountered preserves order and multiplicity.

## 4. Approach and Reasoning

Start with two empty arrays. Visit the input from left to right; append each value to the first group when it is at least the target, otherwise append it to the second. Return the pair of groups.

## 5. Logic Breakdown

1. Create `[reached, below]` as two empty arrays.
2. Inspect each score once, in order.
3. Use an inclusive comparison with `target` to choose a group.
4. Append to that group, then return both arrays.

## 6. Pseudocode

```text
make reached and below empty
for each score in input order:
    if score is at least target: append to reached
    otherwise: append to below
return [reached, below]
```

## 7. Programming Concepts

- **Array traversal:** a loop visits every input element.
- **Conditional branching:** selects the destination group.
- **Append (`push`):** adds an item to the end of an array.
- **Stable grouping:** processing in input order preserves relative order within each group.

## 8. Implementation Notes

The user-authored submission is saved verbatim in [`solution.js`](./solution.js). Its indices match the requested result: `scoresAll[0]` is reached and `scoresAll[1]` is below. `>=` places equality in the first group. The function does not alter the input array.

## 9. Complexity Analysis

For `n` scores, each is checked and appended once. The output contains all `n` scores.

| Measure | Complexity |
|---|---|
| Time | O(n) |
| Additional space | O(n) for the returned groups |

## 10. Edge Cases

The saved implementation was executed with Node.js against the three provided examples and empty input; all four matched the expected results.

| Case | Expected result |
|---|---|
| `[40,70,50]`, target `50` | `[[70,50],[40]]` |
| `[10,20]`, target `30` | `[[],[10,20]]` |
| `[50,80]`, target `50` | `[[50,80],[]]` |
| `[]`, any valid target | `[[],[]]` |

## 11. Possible Improvements

`reached` and `below` would describe the two arrays more clearly than `scoresAll[0]` and `scoresAll[1]`, but the current indexing is correct and directly matches the required return shape. This is optional readability, not a correctness fix.

## 12. Key Takeaways

- Inclusive comparisons (`>=`) handle equality at a threshold.
- A left-to-right pass with append preserves order and duplicates.
- Return arrays even when they are empty to keep the output shape consistent.
