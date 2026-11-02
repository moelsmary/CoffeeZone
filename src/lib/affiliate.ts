// قم بتغيير الـ Tag الخاص بك هنا من لوحة تحكم Amazon Associates (مثل: yourname-21)
export const AMAZON_AFFILIATE_TAG = "coffeehub-21";

// متجر أمازون المفضل: com, eg (مصر), sa (السعودية), ae (الإمارات)
export const AMAZON_DEFAULT_REGION: "eg" | "sa" | "ae" | "com" = "eg";

export function getAmazonAffiliateUrl(searchQuery: string, customTag?: string, region = AMAZON_DEFAULT_REGION): string {
  const tag = customTag || AMAZON_AFFILIATE_TAG;
  const encodedQuery = encodeURIComponent(searchQuery);
  
  switch (region) {
    case "eg":
      return `https://www.amazon.eg/s?k=${encodedQuery}&tag=${tag}`;
    case "sa":
      return `https://www.amazon.sa/s?k=${encodedQuery}&tag=${tag}`;
    case "ae":
      return `https://www.amazon.ae/s?k=${encodedQuery}&tag=${tag}`;
    default:
      return `https://www.amazon.com/s?k=${encodedQuery}&tag=${tag}`;
  }
}
