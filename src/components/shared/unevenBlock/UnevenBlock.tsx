import React, { ReactNode } from "react";
import cn from "classnames";
import style from "./unevenBlock.module.scss";

interface IUnevenBlock {
  children?: ReactNode;
  contentPaddingStyle?: string;
  unevenBlockDecorRotateStyle?: string;
  unevenBlockDecorRotateBGStyle?: string;
  isDecorTopBottom: boolean;
}

const UnevenBlock: React.FC<IUnevenBlock> = ({
  children,
  contentPaddingStyle,
  unevenBlockDecorRotateStyle,
  unevenBlockDecorRotateBGStyle,
  isDecorTopBottom,
}) => (
  <section className={style.unevenBlockWrapper}>
    {isDecorTopBottom && <div className={style.decorFirst} />}

    <div className={style.unevenBlockWrap}>
      <div
        className={cn(
          `unevenBlockDecorRotate`,
          unevenBlockDecorRotateStyle,
          unevenBlockDecorRotateBGStyle
        )}
      />
      <div className={cn(`unevenBlockContent`, contentPaddingStyle)}>
        {children}
      </div>
    </div>

    {isDecorTopBottom && <div className={style.decorSecond} />}
  </section>
);

export default UnevenBlock;
