export interface ExchangeRateInfo {
  cbrRate: number;
  effectiveRate: number;
  source: "cbr-json" | "cbr-xml" | "fallback";
}

const FALLBACK_CBR_USD = 95.0;

export async function getLiveUsdRate(): Promise<ExchangeRateInfo> {
  try {
    const res = await fetch("https://www.cbr-xml-daily.ru/daily_json.js", {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const data = await res.json();
      const usd = data?.Valute?.USD;
      if (usd?.Value && usd?.Nominal) {
        const cbrRate = Number(usd.Value) / Number(usd.Nominal);
        if (cbrRate > 0) {
          return {
            cbrRate,
            effectiveRate: Number((cbrRate * 1.05).toFixed(4)),
            source: "cbr-json",
          };
        }
      }
    }
  } catch {
    // fallback to XML
  }

  try {
    const res = await fetch("https://www.cbr.ru/scripts/XML_daily.asp", {
      next: { revalidate: 3600 },
    });
    if (res.ok) {
      const xml = await res.text();
      const blockMatch = xml.match(
        /<Valute[^>]*>[\s\S]*?<CharCode>USD<\/CharCode>[\s\S]*?<\/Valute>/
      );
      if (blockMatch) {
        const nominalMatch = blockMatch[0].match(/<Nominal>(\d+)<\/Nominal>/);
        const valueMatch = blockMatch[0].match(/<Value>([\d.,]+)<\/Value>/);
        if (valueMatch) {
          const nominal = nominalMatch ? Number(nominalMatch[1]) : 1;
          const value = Number(valueMatch[1].replace(",", "."));
          const cbrRate = value / nominal;
          if (cbrRate > 0) {
            return {
              cbrRate,
              effectiveRate: Number((cbrRate * 1.05).toFixed(4)),
              source: "cbr-xml",
            };
          }
        }
      }
    }
  } catch {
    // fallback
  }

  return {
    cbrRate: FALLBACK_CBR_USD,
    effectiveRate: Number((FALLBACK_CBR_USD * 1.05).toFixed(4)),
    source: "fallback",
  };
}
