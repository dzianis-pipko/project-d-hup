const socialLinks = [
  {
    type: "greyFacebook",
    alt: "fb",
  },
  {
    type: "greyLinkedin",
    alt: "in",
  },
  {
    type: "greyYoutube",
    alt: "yt",
  },
  {
    type: "greyTwitter",
    alt: "x",
  },
];

const servicesLinks = [
  {
    href: "/products/sales-booster",
    text: "Footer.sale-booster",
  },
  {
    href: "/try-for-free",
    text: "Footer.wizze-chat",
  },
];

const policyLinks = (locale: string) => [
  {
    // For test
    href: `https://hyperhub.opserver.store/terms?lang=${locale}`,
    // For prod
    // href: `https://dashboard.hyperhub.ai/terms?lang=${locale}`,
    text: "Footer.terms",
  },
  {
    // For test
    href: `https://hyperhub.opserver.store/policy?lang=${locale}`,
    // For prod
    // href: `https://dashboard.hyperhub.ai/policy?lang=${locale}`,
    text: "Footer.policy",
  },
];

const companyLinks = [
  {
    href: "/products",
    text: "Footer.products",
  },
  {
    href: "/prices",
    text: "Footer.prices",
  },
  {
    href: "/faq",
    text: "Footer.faq",
  },
  {
    href: "/blog",
    text: "Footer.blog",
  },
  {
    href: "/contact",
    text: "Footer.contact",
  },
];

export { companyLinks, policyLinks, servicesLinks, socialLinks };
