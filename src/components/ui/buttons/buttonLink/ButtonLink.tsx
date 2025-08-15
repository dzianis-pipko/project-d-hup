import Link from "next/link";
import cn from "classnames";
import style from "./buttonLink.module.scss";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  scrollToId?: string;
  styles?: React.CSSProperties;
  modClass?: string;
  isSales?: boolean;
}

const ButtonLink: React.FC<ButtonLinkProps> = ({
  href,
  children,
  scrollToId,
  styles,
  modClass,
  isSales = false,
}) => {
  const scrollToSection = (
    sectionId: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Link
      className={cn(isSales ? style.salesButton : "button", `${modClass}`)}
      href={href}
      onClick={(e) => scrollToId && scrollToSection(scrollToId, e)}
      style={styles}
    >
      {children}
    </Link>
  );
};

export default ButtonLink;
