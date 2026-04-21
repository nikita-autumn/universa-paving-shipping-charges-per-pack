export function cartDeliveryOptionsTransformRun(input) {
  console.log("[hide/show input]", JSON.stringify(input));

  const slabApplied = input.cart?.zipSlabApplied?.value;
  console.log("[slabApplied]", slabApplied);

  if (!slabApplied) return { operations: [] };

  const targetTitle = `shipping ${slabApplied}`;

  const operations = [];

  for (const group of input.cart.deliveryGroups) {
    for (const option of group.deliveryOptions) {
      const isCapOption = option.title.toLowerCase().startsWith("shipping");
      if (!isCapOption) continue;

      const isMatching = option.title.toLowerCase() === targetTitle.toLowerCase();
      if (!isMatching) {
        operations.push({
          deliveryOptionHide: {
            deliveryOptionHandle: option.handle,
          },
        });
      }
    }
  }

  console.log("[hiding count]", operations.length);
  return { operations };
}

export { cartDeliveryOptionsTransformRun as "cart-delivery-options-transform-run" };