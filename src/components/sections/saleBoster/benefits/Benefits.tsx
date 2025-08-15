// "use client";
import React from "react";
import Image from "next/image";
import BenefitsCard from "@/components/sections/saleBoster/benefitsCard/BenefitsCard";

import { t } from "@/services/Locale/LocaleService";
import Icons, { IconsType } from "@/components/ui/Icons/Icons";
import style from "./benefits.module.scss";

const Benefits: React.FC = () => {
  const benefitsData = [
    {
      id: 1,
      titleFirstLine: t("Benefits.items.item1.title.part1"),
      titleLastLine: t("Benefits.items.item1.title.part2"),
      desc: t("Benefits.items.item1.description"),
      imageList: [
        {
          id: 1,
          type: "box",
        },
      ],
    },
    {
      id: 2,
      titleFirstLine: t("Benefits.items.item2.title.part1"),
      titleLastLine: t("Benefits.items.item2.title.part2"),
      desc: t("Benefits.items.item2.description"),
      imageList: [
        {
          id: 1,
          type: "google",
        },
      ],
    },
    {
      id: 3,
      titleFirstLine: t("Benefits.items.item3.title.part1"),
      titleLastLine: t("Benefits.items.item3.title.part2"),
      desc: t("Benefits.items.item3.description"),
      imageList: [
        {
          id: 1,
          type: "ebay",
        },
        {
          id: 2,
          type: "amazon",
        },
        {
          id: 3,
          type: "etsy",
        },
        {
          id: 4,
          type: "shopee",
        },
      ],
    },
    {
      id: 4,
      titleFirstLine: t("Benefits.items.item4.title.part1"),
      titleLastLine: t("Benefits.items.item4.title.part2"),
      desc: t("Benefits.items.item4.description"),
      imageList: [
        {
          id: 1,
          type: "monica",
        },
        {
          id: 2,
          type: "scribbr",
        },
        {
          id: 3,
          type: "writer",
        },
      ],
    },
    {
      id: 5,
      titleFirstLine: t("Benefits.items.item5.title.part1"),
      titleLastLine: t("Benefits.items.item5.title.part2"),
      desc: t("Benefits.items.item5.description"),
      imageList: [
        {
          id: 1,
          type: "loop",
        },
      ],
    },
    {
      id: 6,
      titleFirstLine: t("Benefits.items.item6.title.part1"),
      titleLastLine: t("Benefits.items.item6.title.part2"),
      desc: t("Benefits.items.item6.description"),
      imageList: [
        {
          id: 1,
          type: "coffee",
        },
      ],
    },
  ];

  const benefitsFooterData = [
    {
      id: 1,
      type: "chip",
      title: t("Benefits.items-footer.item1.title"),
      desc: t("Benefits.items-footer.item1.description.part1"),
      descSecond: "",
    },
    {
      id: 2,
      type: "star",
      title: t("Benefits.items-footer.item2.title"),
      desc: t("Benefits.items-footer.item2.description.part1"),
      descSecond: t("Benefits.items-footer.item2.description.part2"),
    },
    {
      id: 3,
      type: "tags",
      title: t("Benefits.items-footer.item3.title"),
      desc: t("Benefits.items-footer.item3.description.part1"),
      descSecond: "",
    },
    {
      id: 4,
      type: "info",
      title: t("Benefits.items-footer.item4.title"),
      desc: t("Benefits.items-footer.item4.description.part1"),
      descSecond: "",
    },
  ];

  return (
    <section className={style.benefits}>
      <div className="container">
        <h2>
          {t("Benefits.title.part1")}
          <span>{t("Benefits.title.part2")}</span>
        </h2>
        <div className={style.benefitsContainer}>
          {benefitsData.map((item) => (
            <BenefitsCard
              key={item.id}
              titleFirstLine={item.titleFirstLine}
              titleLastLine={item.titleLastLine}
              desc={item.desc}
              imageList={item.imageList}
            />
          ))}
        </div>
        <div className={style.benefitsFooter}>
          {benefitsFooterData.map((item) => (
            <div key={item.id} className={style.benefitsFooterItem}>
              <div>
                <Icons
                  className={style.benefitsFooterItemIcon}
                  type={item.type as IconsType}
                  width={10}
                  height={10}
                  alt="benefits footer icon"
                />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.desc}
                  {item.descSecond && <span>{item.descSecond}</span>}
                </p>
              </div>
              <div className={style.benefitsFooterItemDecorBottom} />
            </div>
          ))}
        </div>
      </div>
      <Image
        className={style.companiesDecor}
        src="/svg/decorative-grid.svg"
        alt="decorGrid"
        width={50}
        height={50}
        priority
      />
    </section>
  );
};

export default Benefits;
