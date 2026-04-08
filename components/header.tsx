"use client";

import { Link, usePathname } from "../i18n/routing";
import React from "react";
import { useTranslations, useLocale } from "next-intl";

const Header = () => {
  const t = useTranslations("Header");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className="flex items-center justify-between px-[100px] py-[15px] fixed w-full z-50 bg-[#009b8e15]">
      <h1 className="text-[#0C4A6E] text-[30px] font-bold">{t("title")}</h1>
      <ul className="flex items-center gap-[20px]">
        <Link
          className="hover:underline cursor-pointer text-[#0C4A6E] hover:font-bold"
          href="/"
        >
          {t("home")}
        </Link>
        <Link
          className="hover:underline cursor-pointer text-[#0C4A6E] hover:font-bold"
          href="/about"
        >
          {t("about")}
        </Link>
        <Link
          className="hover:underline cursor-pointer text-[#0C4A6E] hover:font-bold"
          href="/contact"
        >
          {t("contact")}
        </Link>
      </ul>
      <div className="flex items-center gap-[10px]">
        <Link
          href={pathname}
          locale={locale === "tj" ? "ru" : "tj"}
          className="flex items-center justify-center font-bold text-[#0C4A6E] border-2 border-[#0C4A6E] rounded-full w-[40px] h-[40px] hover:bg-[#0C4A6E] hover:text-white transition-colors"
        >
          {locale === "tj" ? "RU" : "TJ"}
        </Link>
      </div>
      <button className="bg-[#386382] text-white py-[10px] px-[30px] rounded-3xl cursor-pointer">
        {t("getInTouch")}
      </button>
    </div>
  );
};

export default Header;
