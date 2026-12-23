const CAMPAIGN_PARAM = /^utm_/;

/** Repassa ao checkout apenas os parâmetros de campanha presentes na URL atual. */
export function checkoutUrlWithCampaign(checkoutUrl: string, currentSearch: string) {
  const destination = new URL(checkoutUrl);
  const currentParams = new URLSearchParams(currentSearch);

  currentParams.forEach((value, key) => {
    if (CAMPAIGN_PARAM.test(key) || key === "fbclid") {
      destination.searchParams.append(key, value);
    }
  });

  return destination.toString();
}
