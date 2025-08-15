import React from "react";
import style from "./ourProductsSection.module.scss";
import AIDriven from "./aIDriven/AIDriven";
import OurProducts from "./ourProducts/OurProducts";

const OurProductsSection: React.FC = () => (
  <section className={style.ourProductsSectionWrapper}>
    <div className={style.decorFirst} />
    <div className={style.ourProductsWrap}>
      <div className={style.ourProductsDecorRotate} />
      <div className={style.ourProducts}>
        <AIDriven showButtom isDecor />
        <OurProducts />
      </div>
    </div>

    <div className={style.decorSecond} />
  </section>
);

export default OurProductsSection;
