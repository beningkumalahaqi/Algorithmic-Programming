# requestedFields — Copy Only the Requested Fields

> Solution record · Language: JavaScript · 2026-12-01

## 1. Problem Overview

Given a record object and a list of requested property names, create and return a new object containing only those properties and their values.

| Call | Result |
|---|---|
| `requestedFields({age:21,score:8,visits:3}, ["score","visits"])` | `{score:8,visits:3}` |
| `requestedFields({volume:0,speed:4}, ["volume"])` | `{volume:0}` |
| `requestedFields({a:1}, [])` | `{}` |

## 2. Requirements and Constraints

- `record` has at most 8 properties; values are whole numbers from 0 to 100.
- `requested` has at most 8 distinct names, each of which exists in `record`.
- Names contain 1–20 lowercase English letters.
- Return a new object with exactly the requested names and their corresponding values.
- With no requested names, return an empty object. Property order does not matter.

## 3. Problem Analysis

The requested list already identifies exactly which properties belong in the result. Visit that list; for each name, use it both to find the value in `record` and to label the new property. The contract guarantees every lookup succeeds, so no missing-property branch is needed.

## 4. Approach and Reasoning

Start with an empty result object. Traverse `requested` one name at a time, copy the matching value from `record` into the result under that name, then return the result. This naturally excludes all names that the loop never visits.

## 5. Logic Breakdown

1. Create an empty result object.
2. Begin a loop over the names in `requested`.
3. On each pass, the loop variable holds the current name.
4. Read that name's value from `record` and assign it to the same named property in the result.
5. After the loop ends, return the result.

## 6. Pseudocode

```text
FUNCTION requestedFields(record, requested)
    result ← empty object
    FOR EACH name IN requested
        copy record's value for name into result under name
    END FOR
    RETURN result
END FUNCTION
```

## 7. Programming Concepts

| Concept | Role here |
|---|---|
| Object property access | Retrieves the value associated with a name. |
| Dynamic property name | The current loop value selects which property is read and written. |
| `for...of` loop | Visits each requested name once, in sequence. |
| Accumulator | The initially empty result object is gradually filled during the loop. |

## 8. Implementation Notes

The submitted function is saved verbatim in [`solution.js`](./solution.js). It uses `let recordRequested = {}` as the result accumulator and iterates with `for (const name of requested)`. Each iteration assigns `record[name]` to `recordRequested[name]`, then the function returns the accumulator. The input record is not modified.

## 9. Complexity Analysis

Let `k` be the number of requested names. The loop performs one property read and one assignment per name.

| Metric | Complexity | Explanation |
|---|---|---|
| Time | O(k) | Each requested name is processed once. |
| Extra space | O(k) | The result stores one property per requested name. |

With at most 8 requested names, both are bounded by a small constant, but O(k) describes how work and result size grow with the input.

## 10. Edge Cases

| Scenario | Expected behavior | Reason |
|---|---|---|
| Empty requested list | Return `{}` | The loop has no iterations. |
| One requested name | Copy exactly one property | One loop pass. |
| Value is `0` | Preserve `0` | Assignment copies the value directly; no truthiness check is used. |
| All record properties requested | Copy all of them | Every property name is visited. |
| Only some properties requested | Omit the rest | Unrequested names are never added to the result. |

## 11. Possible Improvements

- `const recordRequested = {}` can replace `let` because the variable is never reassigned; properties can still be added to an object bound with `const`.
- A shorter descriptive name such as `result` makes the accumulator's role easy to recognize.
- These are readability improvements only; the submitted logic is correct.

## 12. Key Takeaways

- When a list identifies which object properties to select, loop over that list rather than over every property in the source object.
- In `for...of`, the loop variable is the current array element, not its numeric position. Here it is the current property name.
- An accumulator is a result built gradually as the loop runs.
- Directly copying a numeric value preserves `0`; truthiness-based checks are unnecessary and could cause mistakes.
