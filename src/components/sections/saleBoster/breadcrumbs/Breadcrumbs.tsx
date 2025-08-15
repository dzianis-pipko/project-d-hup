// "use client";
import React from "react";
import Link from "next/link";
import Icons from "@/components/ui/Icons/Icons";
import style from "./breadcrumbs.module.scss";

const Breadcrumbs: React.FC = () => (
  <section className={style.breadcrumbs}>
    <div className="container">
      <ul>
        <li>
          <Link href="/" className={style.breadcrumbsLink}>
            <Icons
              className={style.breadcrumbsHomeIcon}
              type="home"
              alt="home icon"
              width={10}
              height={10}
              priority
            />
          </Link>
        </li>
        <li>
          <Link href="/">Products</Link>
        </li>
        <li>Sales Booster</li>
      </ul>
    </div>
  </section>
);

export default Breadcrumbs;
