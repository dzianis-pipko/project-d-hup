import Image, { ImageProps } from "next/image";

export type IconsType =
  | "usa"
  | "vi"
  | "404"
  | "arrowBlack"
  | "arrowBlue"
  | "facebook"
  | "linkedin"
  | "twitter"
  | "greyFacebook"
  | "greyLinkedin"
  | "greyTwitter"
  | "greyYoutube"
  | "likes"
  | "times"
  | "settings"
  | "boost"
  | "smile"
  | "play"
  | "loading"
  | "comingSoon"
  | "saleBooster"
  | "wizzeChat"
  | "arrowWhiteRotated"
  | "best"
  | "popular"
  | "top"
  | "warning"
  | "box"
  | "google"
  | "ebay"
  | "amazon"
  | "etsy"
  | "shopee"
  | "monica"
  | "scribbr"
  | "writer"
  | "loop"
  | "coffee"
  | "chip"
  | "star"
  | "tags"
  | "info"
  | "home"
  | "download"
  | "note"
  | "users"
  | "draft"
  | "chrome"
  | "logotype"
  | "arrowWhite"
  | "plus"
  | "minus"
  | "bag"
  | "cash"
  | "clock"
  | "support"
  | "ai"
  | "aiLogoGenerator"
  | "aiPresentationCreator"
  | "aiWebsiteBuilder"
  | "arrow";

interface IconsProps extends Omit<ImageProps, "src"> {
  type: IconsType;
}

const IconsSrc: Record<IconsType, string> = {
  usa: "/svg/unitedStates.svg",
  vi: "/svg/vietnam.svg",
  404: "/svg/404.svg",
  arrowBlack: "/svg/black.svg",
  arrowBlue: "/svg/blackHover.svg",
  facebook: "/svg/facebook.svg",
  linkedin: "/svg/linkedin.svg",
  twitter: "/svg/twitter.svg",
  greyFacebook: "/svg/fb.svg",
  greyLinkedin: "/svg/in.svg",
  greyTwitter: "/svg/x.svg",
  greyYoutube: "/svg/yt.svg",
  likes: "/svg/1.svg",
  settings: "/svg/2.svg",
  times: "/svg/3.svg",
  boost: "/svg/4.svg",
  smile: "/svg/smile.svg",
  play: "/svg/play.svg",
  loading: "/svg/ai.svg",
  comingSoon: "/svg/coming_soon_label.svg",
  saleBooster: "/svg/saleBoosterTab.webp",
  wizzeChat: "/svg/wizzeChatTab.webp",
  arrowWhiteRotated: "/svg/salebooster.svg",
  best: "/svg/best.svg",
  popular: "/svg/popular.svg",
  top: "/svg/top.svg",
  warning: "/svg/warning.svg",
  box: "/images/box.png",
  google: "/svg/google.svg",
  ebay: "/images/ebay.png",
  amazon: "/svg/amazon.svg",
  etsy: "/svg/etsy.svg",
  shopee: "/svg/shopee.svg",
  monica: "/svg/monica.webp",
  scribbr: "/svg/scribbr.svg",
  writer: "/svg/writer.svg",
  loop: "/svg/loop.webp",
  coffee: "/svg/coffee.webp",
  chip: "/svg/chip.svg",
  star: "/svg/star.svg",
  tags: "/svg/tags.svg",
  info: "/svg/info.svg",
  home: "/svg/breadcrunbs-home.svg",
  download: "/svg/download.svg",
  note: "/svg/note.svg",
  users: "/svg/users.svg",
  draft: "/svg/darts.svg",
  chrome: "/svg/chrome.svg",
  logotype: "/svg/logotype.svg",
  arrowWhite: "/svg/white.svg",
  plus: "/svg/plus.svg",
  minus: "/svg/minus.svg",
  bag: "/images/bag.png",
  cash: "/images/cash.png",
  clock: "/images/clock.png",
  support: "/images/support.png",
  ai: "/svg/ai_image.svg",
  aiLogoGenerator: "/svg/ai-logo-generator.webp",
  aiPresentationCreator: "/svg/ai-presentation-creator.webp",
  aiWebsiteBuilder: "/svg/ai-website-builder.webp",
  arrow: "/svg/arrow.webp",
};

const Icons: React.FC<IconsProps> = ({ type, alt, ...props }) => {
  const src = IconsSrc[type];

  return <Image alt={alt} src={src} {...props} />;
};

export default Icons;
