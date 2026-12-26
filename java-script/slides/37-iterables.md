---
layout: pageBar
class: content-offset
---

# What Is an Iterable?

An **iterable** provides an iterator that yields a sequence of values.

| Value | Iterable by default? | Values yielded |
|---|---|---|
| Array | Yes | Array elements |
| String | Yes | Unicode code points |
| Ordinary object literal | No | — |

- `for...of` consumes iterator values.
- `for...in` enumerates enumerable string property names.

<style scoped>
table th, table td { padding: 0.3rem 0.7rem; }
</style>

<!--
- An iterable provides an iterator via Symbol.iterator. Mention the protocol as orientation only, without introducing Symbols or custom iterators yet.
- For an ordinary array, named properties are not included in its default iterator.
- String code points do not always correspond to visible characters.
- Refer to Exercise 02, then demonstrate strings and sparse arrays.
-->
