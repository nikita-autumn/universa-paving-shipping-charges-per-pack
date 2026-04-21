import "@shopify/ui-extensions/preact";
import {
  useShippingAddress,
  useCheckoutToken,
  useApplyAttributeChange
} from "@shopify/ui-extensions/checkout/preact";
import { render } from 'preact';
import { useEffect } from 'preact/hooks';

const API_URL = 'https://shipping-charges.universalpaving.co.uk/api/data/quote';

export default function extension() {
  render(<Extension />, document.body);
}

function Extension() {
  const checkoutToken = useCheckoutToken();
  const { zip } = useShippingAddress();
  const applyAttributeChange = useApplyAttributeChange();

  useEffect(() => {
    if (!checkoutToken || !zip) return;

    const sendQuoteRequest = async () => {
      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ checkoutToken, postalCode: zip }),
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const { data } = await response.json();
        console.log('[DEBUG] fetch response:', data);

        if (data != null) {
          await applyAttributeChange({
            type: "updateAttribute",
            key: "zip_shipping_cost",
            value: String(data.calculatedShipping ?? 0),
          });

          await applyAttributeChange({
            type: "updateAttribute",
            key: "zip_slab_applied",
            value: String(data.slabApplied ?? 0),  // 100
          });

          await applyAttributeChange({
            type: "updateAttribute",
            key: "zip_discount",
            value: String(data.discount ?? 0),  // 85
          });

          console.log("zip_shipping_cost:", data.calculatedShipping);
          console.log("zip_slab_applied:", data.slabApplied);
          console.log("zip_discount:", data.discount);
        }
      } catch (err) {
        console.error('Failed to fetch shipping charges:', err);
      }
    };

    sendQuoteRequest();
  }, [checkoutToken, zip]);

  return null;
}