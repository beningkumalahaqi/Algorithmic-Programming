# taskToFront — Move One Task to the Front

> Solution record · Language: JavaScript · Verified with Node.js · 2026-12-01

## 1. Problem Overview

Move the task at a given zero-based index to the front of the array, preserving the order of all other tasks. Return the resulting array.

## 2. Requirements and Constraints

- `tasks` has 1–20 nonempty strings, each at most 20 characters.
- `index` always identifies an existing position.
- Names may repeat; only the indexed occurrence moves.
- Moving index `0` leaves the order unchanged.

## 3. Problem Analysis

This is an array rearrangement. The selected element must be preserved separately, while the portions before and after it are copied in their existing order. Matching by name would be incorrect because names can repeat.

## 4. Approach and Reasoning

Read `tasks[index]`, take the prefix before it and suffix after it with `slice`, then construct an array with the selected task followed by those two slices. For index zero, the current implementation returns `tasks` directly.

## 5. Logic Breakdown

1. If the selected position is zero, return the input array.
2. Save the task at the selected position.
3. Collect elements before and after that position.
4. Return a new array with the selected task first and both slices after it.

## 6. Pseudocode

```text
If index is zero, return tasks.
Save the task at index.
Take the elements before index and after index.
Return the saved task followed by those two groups.
```

## 7. Programming Concepts

- `slice(start, end)` copies a portion and excludes `end`.
- The spread syntax inserts array elements into a new array literal.
- Index-based selection moves one occurrence even if values repeat.

## 8. Implementation Notes

The submitted implementation is preserved in [`solution.js`](./solution.js). Review found the selection and slice boundaries correct. `selectedTask` is implicitly scoped because it lacks `const` or `let`; declare it locally (for example, with `const`) to avoid creating or overwriting a global binding. The index-zero branch returns the original array, while the other branch creates a new one; the statement does not specify whether a fresh array is required for index zero.

## 9. Complexity Analysis

| Measure | Complexity | Reason |
|---|---|---|
| Time | O(n) | Slices and array construction process the tasks. |
| Extra space | O(n) | The nonzero branch creates slices and a result array. |

## 10. Edge Cases

| Case | Input | Expected | Result |
|---|---|---|---|
| Provided middle position | `["write", "test", "ship"]`, `1` | `["test", "write", "ship"]` | Passed |
| Provided last position | `["a", "b", "c", "d"]`, `3` | `["d", "a", "b", "c"]` | Passed |
| Already first | `["a", "b"]`, `0` | `["a", "b"]` | Passed |
| Repeated name, move second occurrence | `["go", "wait", "go"]`, `2` | `["go", "go", "wait"]` | Passed |

All four cases were run with Node.js and passed.

## 11. Possible Improvements

Declare `selectedTask` with `const` inside the `else` block. This makes its scope explicit and prevents accidental global assignment. No other correctness change is needed for the stated constraints.

## 12. Key Takeaways

- When moving one item, select by index rather than by value if duplicates are allowed.
- Slicing the prefix and suffix around an index preserves all other elements' order.
- In JavaScript, spreading those slices into an array literal creates one flat result array.
