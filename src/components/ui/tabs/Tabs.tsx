/* eslint-disable @typescript-eslint/no-explicit-any */
import React, {
  Dispatch,
  SetStateAction,
  useCallback,
  PropsWithChildren,
  useState,
} from "react";
import Image from "next/image";
import cn from "classnames";
import { TabsValue } from "@/constants/tab";
import style from "./Tabs.module.scss";

interface TabsProps extends PropsWithChildren {
  getTabValue?: Dispatch<SetStateAction<TabsValue>>;
}

const Tabs: React.FC<TabsProps> = ({ children, getTabValue }) => {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabClick = useCallback(
    (index: number, tabLabel: string) => {
      setActiveTab(index);
      getTabValue!(tabLabel as TabsValue);
    },
    [getTabValue]
  );

  return (
    <section className={style.pricesContent}>
      <div className={style.pricesTabs}>
        {React.Children.map(children, (child, index) => {
          const tabLabel = (child as any).props.label;
          const tabIcon = (child as any).props.icon;

          return (
            <div
              key={tabLabel}
              className={cn(
                style.tabCard,
                activeTab === index && style.tabCardAcive
              )}
              onClick={() => handleTabClick(index, tabLabel)}
              aria-hidden="true"
            >
              <Image
                className={style.tabCardIcon}
                src={tabIcon}
                alt="tab icon"
                width={100}
                height={100}
              />

              <h2>{tabLabel}</h2>
            </div>
          );
        })}
      </div>
      <div className={style.pricesContentTabs}>
        {React.Children.toArray(children)[activeTab]}
      </div>
    </section>
  );
};

export default Tabs;
