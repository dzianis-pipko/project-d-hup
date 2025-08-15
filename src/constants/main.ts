import { IconsType } from "@/components/ui/Icons/Icons";

interface PoweredByAi {
  id: string;
  href: string;
  text: string;
}

interface AboutUsCards {
  iconsType: IconsType;
  alt: string;
  header: string;
  text: string;
}

interface BenefitsCard extends AboutUsCards {
  mod: string;
  imageMod: string;
}

export const poweredByAiLinks: PoweredByAi[] = [
  {
    id: "sale-booster",
    href: "/products/sales-booster",
    text: "MainSection.cardThird.sale-booster",
  },
  {
    id: "wizze-chat",
    href: "/",
    text: "MainSection.cardThird.wizze-chat",
  },
];

export const aboutUsCards: AboutUsCards[] = [
  {
    iconsType: "likes",
    alt: "likes",
    header: "AboutUsSection.life.title",
    text: "AboutUsSection.life.description",
  },
  {
    iconsType: "settings",
    alt: "settings",
    header: "AboutUsSection.tools.title",
    text: "AboutUsSection.tools.description",
  },
  {
    iconsType: "times",
    alt: "times",
    header: "AboutUsSection.time.title",
    text: "AboutUsSection.time.description",
  },
  {
    iconsType: "boost",
    alt: "boost",
    header: "AboutUsSection.grow.title",
    text: "AboutUsSection.grow.description",
  },
];

export const benefitsCard: BenefitsCard[] = [
  {
    iconsType: "bag",
    alt: "bag",
    imageMod: "imageWrap",
    header: "OurBenefitsSection.special-for-you.title",
    mod: "benefitsItemFirst",
    text: "OurBenefitsSection.special-for-you.description",
  },
  {
    iconsType: "ai",
    alt: "ai",
    imageMod: "imageWrapBig",
    mod: "benefitsItemSecond",
    header: "OurBenefitsSection.advanced-ai.title",
    text: "OurBenefitsSection.advanced-ai.description",
  },
  {
    iconsType: "cash",
    alt: "cash",
    imageMod: "imageWrap",
    mod: "benefitsItemThird",
    header: "OurBenefitsSection.cost.title",
    text: "OurBenefitsSection.cost.description",
  },
  {
    iconsType: "clock",
    alt: "clock",
    imageMod: "imageWrap",
    mod: "benefitsItemFourth",
    header: "OurBenefitsSection.time.title",
    text: "OurBenefitsSection.time.description",
  },
  {
    iconsType: "support",
    alt: "support",
    imageMod: "imageWrap",
    mod: "benefitsItemFifth",
    header: "OurBenefitsSection.support.title",
    text: "OurBenefitsSection.support.description",
  },
];
