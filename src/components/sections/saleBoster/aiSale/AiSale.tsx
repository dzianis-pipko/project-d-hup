import React from "react";

import Image from "next/image";
import { t } from "@/services/Locale/LocaleService";
import style from "./aiSale.module.scss";

const AiSale: React.FC = () => (
  <section className={style.aiSale}>
    <div className={style.aiSaleContent}>
      <div className={style.aiSaleDecorContent}>
        <div className={style.aiSaleContentDecorWrapLeft}>
          <Image
            className={style.aiSaleContentDecorWrapBigDecorRevert}
            src="/images/saleBooster/waveBig.png"
            alt=""
            width={38}
            height={203}
          />
          <Image
            className={style.aiSaleContentDecorWrapSmallDecorRevert}
            src="/images/saleBooster/waveSmall.png"
            alt=""
            width={50}
            height={50}
          />
        </div>
        <Image
          className={style.aiSaleContentAiIcon}
          src="/images/saleBooster/aiSale.webp"
          alt="aiSale"
          width={140}
          height={158}
        />
        <div className={style.aiSaleContentDecorWrapRight}>
          <Image
            className={style.aiSaleContentDecorWrapSmallDecor}
            src="/images/saleBooster/waveSmall.png"
            alt="waveSmall"
            width={50}
            height={50}
          />
          <Image
            className={style.aiSaleContentDecorWrapBigDecor}
            src="/images/saleBooster/waveBig.png"
            alt="waveBig"
            width={38}
            height={203}
          />
        </div>
      </div>
      <div className={style.aiSaleDescription}>
        <h2>
          {t("AiSale.title.part1")} <span>{t("AiSale.title.part2")}</span>{" "}
          {t("AiSale.title.part3")}
        </h2>
        <p>{t("AiSale.description")}</p>
      </div>
    </div>
  </section>
);

export default AiSale;
