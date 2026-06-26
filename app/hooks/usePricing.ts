import { useState, useMemo, useCallback } from 'react';
import { PRICING_CONFIG } from '@/app/constants/data';
import type { CurrencyCode, BillingCycle, PricingTier } from '@/app/types';

export function usePricing() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  // Memoize currency configuration retrieval
  const currencyConfig = useMemo(() => PRICING_CONFIG.currencies[currency], [currency]);

  // Handler functions wrapped in useCallback to keep props stable
  const handleCurrencyChange = useCallback((newCurrency: CurrencyCode) => {
    setCurrency(newCurrency);
  }, []);

  const handleBillingChange = useCallback((newCycle: BillingCycle) => {
    setBillingCycle(newCycle);
  }, []);

  // Compute the final tier data derived from config, currency, and cycle
  const computedTiers: PricingTier[] = useMemo(() => {
    return PRICING_CONFIG.tiers.map((tierData) => {
      let displayPrice = 'Custom';
      let displayPeriod = '';

      if (tierData.basePrice !== null) {
        // Calculate raw numeric price
        let rawPrice = tierData.basePrice * currencyConfig.multiplier;
        
        // Apply annual 20% discount AND multiply by 12 for annual price
        if (billingCycle === 'annual') {
          rawPrice = rawPrice * 12 * PRICING_CONFIG.annualDiscount;
          displayPeriod = '/year';
        } else {
          displayPeriod = '/month';
        }

        // Format to string based on locale
        displayPrice = new Intl.NumberFormat(currencyConfig.locale, {
          style: 'currency',
          currency: currencyConfig.code,
          maximumFractionDigits: 0, // Keep prices clean without decimals
        }).format(rawPrice);
      }

      return {
        id: tierData.id,
        name: tierData.name,
        price: displayPrice,
        period: displayPeriod,
        description: tierData.description,
        features: tierData.features,
        cta: tierData.cta,
        highlighted: tierData.highlighted,
      };
    });
  }, [currencyConfig, billingCycle]);

  return {
    currency,
    billingCycle,
    handleCurrencyChange,
    handleBillingChange,
    computedTiers,
  };
}
