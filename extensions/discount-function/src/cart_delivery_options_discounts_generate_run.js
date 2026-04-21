import {
  DeliveryDiscountSelectionStrategy,
} from "../generated/api";

export function cartDeliveryOptionsDiscountsGenerateRun(input) {
  console.log("[option discount input]", JSON.stringify(input));

  const allDeliveryOptions = input.cart?.deliveryGroups
    ?.flatMap(group => group.deliveryOptions) ?? [];

  if (!allDeliveryOptions.length) return { operations: [] };

  const slabApplied = parseFloat(input.cart?.zipSlabApplied?.value);
  const discount = parseFloat(input.cart?.zipDiscount?.value);

  console.log("[slabApplied]", slabApplied);
  console.log("[discount]", discount);

  if (!slabApplied || !discount || discount <= 0) return { operations: [] };

  const matchingOption = allDeliveryOptions.find(
    option => option.title.toLowerCase() === `shipping ${slabApplied}`.toLowerCase()
  );
  console.log("[matchingOption]", matchingOption?.title);

  if (!matchingOption) return { operations: [] };

  return {
    operations: [{
      deliveryDiscountsAdd: {
        candidates: [{
          message: "Shipping discount applied",
          targets: [{
            deliveryOption: { handle: matchingOption.handle },
          }],
          value: {
            fixedAmount: {
              amount: discount.toFixed(2),
            },
          },
        }],
        selectionStrategy: DeliveryDiscountSelectionStrategy.All,
      },
    }],
  };
}

export { cartDeliveryOptionsDiscountsGenerateRun as "cart-delivery-options-discounts-generate-run" };