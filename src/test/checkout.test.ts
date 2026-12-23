import { describe, expect, it } from "vitest";

import { checkoutUrlWithCampaign } from "@/lib/checkout";

const CHECKOUT = "https://pay.kirvano.com/c33839f7-3deb-495c-97e5-a4fb264099dc";

describe("checkoutUrlWithCampaign", () => {
  it("repassa todos os parâmetros utm_ e o fbclid", () => {
    const result = new URL(
      checkoutUrlWithCampaign(CHECKOUT, "?utm_source=instagram&utm_campaign=lancamento&fbclid=abc123"),
    );

    expect(result.origin + result.pathname).toBe(CHECKOUT);
    expect(result.searchParams.get("utm_source")).toBe("instagram");
    expect(result.searchParams.get("utm_campaign")).toBe("lancamento");
    expect(result.searchParams.get("fbclid")).toBe("abc123");
  });

  it("não repassa parâmetros que não sejam de campanha", () => {
    const result = new URL(checkoutUrlWithCampaign(CHECKOUT, "?plano=anual&utm_medium=cpc"));

    expect(result.searchParams.has("plano")).toBe(false);
    expect(result.searchParams.get("utm_medium")).toBe("cpc");
  });

  it("mantém o checkout inalterado quando não há campanha", () => {
    expect(checkoutUrlWithCampaign(CHECKOUT, "")).toBe(CHECKOUT);
  });
});
