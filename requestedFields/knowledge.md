# Reusable Knowledge — Selecting Object Properties from a Name List

> Entry from solving `requestedFields` (2026-12-01). Problem-agnostic; intended for reuse.

## 1. Let the selection list drive the loop

If one input lists exactly which fields to keep, iterate over that list. This avoids inspecting source properties that should not be included. For each listed name, read the source value and place it into the result under the same name.

## 2. What `for...of` gives you

In JavaScript, `for (const item of list)` puts each element of the list into `item`, one at a time. When the list contains strings, the loop variable is the current string, not its index.

| Pass | Current name in `["score", "visits"]` |
|---|---|
| First | `"score"` |
| Second | `"visits"` |

The loop body runs once per element. An empty list means zero passes.

## 3. Dynamic object properties

Bracket access lets a variable supply a property name: `object[name]`. This is useful when the property is known only while looping. Dot access such as `object.name` would look for the literal property named `name`, not the property whose name is stored in the variable.

## 4. Build results with an accumulator

An accumulator is a value that starts empty and is updated during a loop. For object selection, start with an empty object and add one requested property per pass. Return it after the loop. This pattern also works for filtered lists, summaries, and grouped data.

## 5. Avoid truthiness checks for valid zero values

When zero is a valid value, copy it directly. A condition such as `if (value)` treats `0` as false and can accidentally skip a requested property. Likewise, an empty string or `false` may be legitimate data in other tasks.

## 6. Checklist

1. Which input identifies the items to keep?
2. Does each loop pass give an item or an index?
3. Is the destination initialized before the loop?
4. Does each pass copy exactly one selected item?
5. Does the zero-item case naturally produce the required empty result?
