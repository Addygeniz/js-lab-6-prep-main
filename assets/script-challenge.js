"use strict";

/* ── Puzzle 1 — Variables & Type Coercion ─────────────────────── */
// Write a multiply(a, b) function and call it with the string values below.
// Observe what happens, then fix the call using Number() so the result is 96.
// Log pricePerUnit, quantity, and the corrected result.

const pricePerUnit = "12";
const quantity = "8";


/* ── Puzzle 2 — Conditionals ──────────────────────────────────── */
// Using the corrected total from Puzzle 1, log a status message:
//   > 150  →  "Over budget"
//   > 75   →  "Getting close"
//   else   →  "Within budget"


/* ── Puzzle 3 — Functions That Return Values ──────────────────── */
// Refactor Puzzles 1 and 2 into two functions that return — don't log — their results:
//   calculateTotal(price, qty)  →  returns the product
//   getStatus(total)            →  returns the status string
// Call them together and log the results. Test at least three combinations.


/* ── Puzzle 4 — Rendering to the DOM ─────────────────────────── */
// Use your Puzzle 3 functions to calculate a total and status.
// Set the textContent of #p4-total and #p4-status. Do not use innerHTML.


/* ── Puzzle 5 — Handling Form Input ──────────────────────────── */
// Fill in the submit handler: read #input-price and #input-qty, convert to
// numbers, calculate total and status, then update #p5-total and #p5-status.

const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();
});
