"use strict";

//Write your solutions in the spaces marked TODO.

/* ── Puzzle 1 ─────────────────────────────────────────────────── */
/*
  Two values are declared as strings. This is intentional.
  Do not change these declarations.
*/
const pricePerUnit = "12";
const quantity = "8";

// TODO: write a function called multiply(a, b) that returns a * b

// TODO: call multiply() with the raw string variables and log the result.
//       What do you notice about the output?

// TODO: fix the call using Number() so the result is the number 96.
//       Log pricePerUnit, quantity, and the corrected result.

/* ── Puzzle 2 ─────────────────────────────────────────────────── */
/*
  Use the corrected numeric total from Puzzle 1.
*/

// TODO: write an if / else if / else block that logs:
//   "Over budget"   — if total is greater than 150
//   "Getting close" — if total is greater than 75
//   "Within budget" — otherwise
//
// Change pricePerUnit and quantity above to test all three branches.

/* ── Puzzle 3 ─────────────────────────────────────────────────── */

// TODO: function calculateTotal(price, qty)
//   - accepts two numbers as parameters
//   - returns their product
//   - do NOT log inside this function

// TODO: function getStatus(total)
//   - accepts a number as a parameter
//   - returns the appropriate status string (same thresholds as Puzzle 2)
//   - do NOT log inside this function — only return the string

// TODO: call both functions together and log their results.
//       Test at least three different combinations, e.g.:
//
// const total = calculateTotal(12, 8);
// console.log(total, getStatus(total));

/* ── Puzzle 4 ─────────────────────────────────────────────────── */

// TODO: call calculateTotal() and getStatus() with values of your choice.
//       Store the results in variables.

// TODO: find the element with id "p4-total" and set its textContent.

// TODO: find the element with id "p4-status" and set its textContent.

// Do NOT use innerHTML — use textContent only.

/* ── Puzzle 5 ─────────────────────────────────────────────────── */
/*
  The event listener structure below is provided for you.
  Do not change the addEventListener line or the event.preventDefault() call.
  Fill in the handler body.
*/
const orderForm = document.getElementById("order-form");

orderForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // TODO: read the value from the input with id "input-price"

  // TODO: read the value from the input with id "input-qty"

  // TODO: convert both values to numbers using Number()

  // TODO: calculate the total using calculateTotal()

  // TODO: get the status string using getStatus()

  // TODO: find the element with id "p5-total" and update its textContent

  // TODO: find the element with id "p5-status" and update its textContent
});
