export function cartLinesDiscountsGenerateRun(input) {
  console.log("[line discount input]", JSON.stringify(input));
  // Abhi koi cart line discount nahi lagana
  return { operations: [] };
}

export { cartLinesDiscountsGenerateRun as "cart-lines-discounts-generate-run" };