import { mkdirSync, writeFileSync } from "node:fs";

// One-star review of Monday, written as if Monday were a restaurant.
const review =
  "Booked Monday for 9am. It seated us at noon, served lukewarm motivation, and the waiter, my boss, blamed the kitchen. One star.";

// The gate: 1-180 characters, at most 25 words, one line, plain text.
const words = review.trim().split(/\s+/).length;
if (review.length < 1 || review.length > 180 || words > 25 || review.includes("\n")) {
  throw new Error(`review fails the gate: ${review.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review);
