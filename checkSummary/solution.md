# checkSummary — Summarize the Check Results

> Solution record · Language: JavaScript · Verified with Node.js · 2026-12-01

## 1. Problem Overview

Count how many entries in `results` are `"pass"`, `"fail"`, and `"skip"`. Return all three counts, including zero counts.

```javascript
checkSummary(["pass", "fail", "pass", "skip"])
// → { pass: 2, fail: 1, skip: 1 }
```

## 2. Requirements and Constraints

- `results` contains 0 to 20 entries.
- Every entry is exactly `"pass"`, `"fail"`, or `"skip"`.
- Return an object with properties `pass`, `fail`, and `skip`.
- Include every property even when its count is zero.

## 3. Problem Analysis

This is a counting traversal. Keep one counter for each possible entry, initialize all counters to zero, and increment the matching counter once per item. The zero initialization handles empty arrays.

## 4. Approach and Reasoning

Visit each result once and select its corresponding counter. Since the input guarantees only the three listed strings, the final `else` branch correctly represents `"skip"`.

**Why it works:** each entry contributes exactly one increment to its own category, and all counters begin at zero. After all entries are visited, each counter equals the number of occurrences of that category.

## 5. Logic Breakdown

1. Create `summaryObject` with all three counters set to zero.
2. For each `result`, increment the matching property.
3. Return `summaryObject` after the loop.

## 6. Pseudocode

```text
FUNCTION checkSummary(results)
    create summaryObject with pass, fail, and skip set to 0
    FOR each result in results
        IF result is "pass", increment summaryObject.pass
        ELSE IF result is "fail", increment summaryObject.fail
        ELSE increment summaryObject.skip
    RETURN summaryObject
END FUNCTION
```

## 7. Programming Concepts

| Concept | Role |
|---|---|
| Array traversal | Visits every result once. |
| Object | Stores the three named counts. |
| Counters | Track occurrences of each category. |
| Conditional branching | Chooses which counter to increment. |

## 8. Implementation Notes

The submitted implementation is saved verbatim in [`solution.js`](./solution.js).

- `summaryObject` clearly groups the three counts under the requested property names.
- The `for...of` loop reads each value directly without needing an index.
- `==` works for the guaranteed string inputs, though `===` is the usual JavaScript choice because it avoids type coercion.
- The final `else` is correct under the stated guarantee that every entry is one of the three allowed values.

## 9. Complexity Analysis

| Measure | Complexity | Reason |
|---|---|---|
| Time | O(n) | Each of the `n` results is processed once. |
| Auxiliary space | O(1) | Three counters are maintained regardless of input size. |

## 10. Edge Cases

The submitted function was run with Node.js against the provided examples and these boundary cases; all returned the expected values.

| Input | Expected result |
|---|---|
| `["pass", "fail", "pass", "skip"]` | `{ pass: 2, fail: 1, skip: 1 }` |
| `["pass", "pass"]` | `{ pass: 2, fail: 0, skip: 0 }` |
| `[]` | `{ pass: 0, fail: 0, skip: 0 }` |
| `["skip"]` | `{ pass: 0, fail: 0, skip: 1 }` |

## 11. Possible Improvements

Use strict equality (`===`) for the string comparisons. This is a consistency and safety improvement; given the problem's input guarantee, it does not change the result.

## 12. Key Takeaways

- Initialize every category counter so the result shape remains complete even when a category is absent.
- A single pass is enough when each item belongs to exactly one known category.
- A fallback branch is safe when the input contract rules out unexpected values.
