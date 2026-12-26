---
layout: pageBar
class: content-offset
---

# Quiz - Match the Function Results

<script setup lang="ts">
import matchingData from '../data/quiz-demo-09-matching.json'
</script>

<p style="font-size: 0.95rem; line-height: 1.25; margin-bottom: 0.35rem">
  <code>calculateRemaining(estimated, spent = 5)</code> returns <code>estimated - spent</code>.
  <code>printTitle(title)</code> logs its argument without returning a value.
</p>

<div>
  <Matching :data="matchingData" :compact="true" />
</div>

<!--
- Ask attendees to match the five pairs. Discuss the reason for each match before moving on.
-->
