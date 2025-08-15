// "use client";
import React from "react";
import Icons, { IconsType } from "@/components/ui/Icons/Icons";
import style from "./benefitsCard.module.scss";

type ImageUrl = {
  id: number;
  type: string;
};

interface IBenefitsCard {
  titleFirstLine: string;
  titleLastLine: string;
  desc: string;
  imageList?: ImageUrl[];
}

const BenefitsCard: React.FC<IBenefitsCard> = ({
  titleFirstLine,
  titleLastLine,
  desc,
  imageList,
}) => (
  <div className={style.benefitsCardContainer}>
    <div className={style.benefitsCard}>
      <h3>
        {titleFirstLine}
        <span>{titleLastLine}</span>
      </h3>
      <p>{desc}</p>
      <div className={style.benefitsCardDecor} />
      <div className={style.benefitsCardCompanies}>
        {imageList &&
          imageList.map((item) => (
            <Icons
              key={item.id}
              className={style.benefitsCardCompaniesLogo}
              type={item.type as IconsType}
              width={500}
              height={500}
              alt="companies logo"
            />
          ))}
      </div>
    </div>
  </div>
);

export default BenefitsCard;
