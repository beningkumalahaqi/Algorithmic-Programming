# directConnections — Count Direct Links

> Solution record · Language: JavaScript

## 1. Problem Overview

Given a list of pairs representing bidirectional direct links between computers, count how many pairs contain a chosen computer.

## 2. Requirements and Constraints

- Input: `connections`, containing 0 to 20 pairs, and `computer`, an integer from 0 to 20.
- A pair has distinct computers; no link is repeated, including in reverse.
- Output: number of pairs directly involving `computer`; return `0` when none do.
- Do not count computers reachable through multiple links.

## 3. Problem Analysis

This is a traversal and counting task. Each pair represents one direct link, so examine both endpoints of every pair and count the pair if either endpoint matches the chosen computer.

## 4. Approach and Reasoning

The solution inspects each pair once. Since the link is bidirectional, the chosen computer may be at index `0` or index `1`. The OR condition counts a pair at most once, including if the match is on either side.

## 5. Logic Breakdown

1. Start the count at zero.
2. Visit each pair in the list.
3. Compare both computers in the pair with the chosen computer.
4. Increase the count if either matches.
5. Return the count after all pairs have been checked.

## 6. Pseudocode

```text
count = 0
for each pair in connections:
    if either endpoint equals computer:
        count = count + 1
return count
```

## 7. Programming Concepts

- **Loop:** visits every pair in the input.
- **Condition:** checks both endpoints.
- **Counter:** records how many pairs match.

## 8. Implementation Notes

The submitted JavaScript is saved verbatim in [`solution.js`](./solution.js). It uses strict equality to compare computer numbers and `||` to combine the endpoint checks.

## 9. Complexity Analysis

| Metric | Complexity | Explanation |
|---|---|---|
| Time | O(n) | Each of the `n` pairs is checked once. |
| Auxiliary space | O(1) | Only a counter and a reference to the current pair are used. |

## 10. Edge Cases

| Scenario | Input | Expected |
|---|---|---:|
| Chosen computer at first endpoint | `[[0,1],[2,0],[1,3]], 0` | 2 |
| Chosen computer at second endpoint | `[[0,1],[1,2]], 0` | 1 |
| Computer absent | `[[0,1],[1,2]], 3` | 0 |
| No links | `[], 4` | 0 |

## 11. Possible Improvements

The logic is correct. A style-only improvement would be consistent indentation and semicolons; the submitted file remains unchanged as requested by the archive conventions.

## 12. Key Takeaways

For a list of undirected links, each pair is one direct connection. Check both endpoints, and count the pair once if either endpoint matches. A simple scan avoids accidentally counting indirect reachability.
