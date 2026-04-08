import React from "react";
import img00 from "../../../public/img00.svg";
import img33 from "../../../public/img33.svg";
import { useTranslations } from 'next-intl';

const Page = () => {
  const t = useTranslations('ContactPage');

  return (
    <div>
      <section className="overflow-hidden bg-[#f7fbff] px-[100px] py-[90px]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-[70px] xl:grid-cols-[1fr_1.02fr]">
          <div className="max-w-[560px]">
            <span className="inline-block text-[14px] font-bold uppercase tracking-[0.12em] text-[#6c8aa6]">
              {t('Hero.badge')}
            </span>

            <h2 className="mt-[26px] text-[78px] font-semibold leading-[0.95] tracking-[-0.06em] text-[#26313a]">
              <span className="block">
                {t('Hero.title1')} <span className="text-[#4f7a9d]">{t('Hero.title2')}</span>
              </span>
            </h2>

            <p className="mt-[30px] max-w-[500px] text-[20px] leading-[1.7] text-[#6f7c88]">
              {t('Hero.description')}
            </p>
          </div>

          <div className="relative flex justify-end">
            <div className="relative h-[690px] w-full max-w-[620px] overflow-hidden rounded-[18px] bg-[#dfe7ee]">
              <img
                src={img00.src}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[24px] left-[-28px] z-10 w-[320px] rounded-[18px] bg-white px-[22px] py-[20px]">
              <p className="text-[16px] leading-[1.55] text-[#6c7480]">
                {t('Hero.quote')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f9fd] px-[100px] py-[80px]">
        <div className="mx-auto grid max-w-[1320px] grid-cols-[1.6fr_1fr] gap-[52px]">
          <div className="rounded-[20px] bg-white px-[34px] py-[34px] shadow-[0_10px_35px_rgba(76,104,132,0.08)]">
            <h2 className="text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#2e3943]">
              {t('Form.title')}
            </h2>

            <div className="mt-[34px] grid grid-cols-2 gap-x-[18px] gap-y-[22px]">
              <div>
                <label className="mb-[10px] block text-[16px] font-medium leading-[1.2] text-[#3d4650]">
                  {t('Form.name')}
                </label>
                <input
                  type="text"
                  placeholder={t('Form.namePlaceholder')}
                  className="h-[50px] w-full rounded-[12px] border-0 bg-[#dce7ef] px-[16px] text-[16px] text-[#49545f] outline-none placeholder:text-[#7f8d99]"
                />
              </div>

              <div>
                <label className="mb-[10px] block text-[16px] font-medium leading-[1.2] text-[#3d4650]">
                  {t('Form.email')}
                </label>
                <input
                  type="text"
                  placeholder={t('Form.emailPlaceholder')}
                  className="h-[50px] w-full rounded-[12px] border-0 bg-[#dce7ef] px-[16px] text-[16px] text-[#49545f] outline-none placeholder:text-[#7f8d99]"
                />
              </div>

              <div className="col-span-2">
                <label className="mb-[10px] block text-[16px] font-medium leading-[1.2] text-[#3d4650]">
                  {t('Form.subject')}
                </label>
                <input
                  type="text"
                  placeholder={t('Form.subjectPlaceholder')}
                  className="h-[50px] w-full rounded-[12px] border-0 bg-[#dce7ef] px-[16px] text-[16px] text-[#49545f] outline-none placeholder:text-[#7f8d99]"
                />
              </div>

              <div className="col-span-2">
                <label className="mb-[10px] block text-[16px] font-medium leading-[1.2] text-[#3d4650]">
                  {t('Form.message')}
                </label>
                <textarea
                  placeholder={t('Form.messagePlaceholder')}
                  className="h-[165px] w-full resize-none rounded-[12px] border-0 bg-[#dce7ef] px-[16px] py-[14px] text-[16px] text-[#49545f] outline-none placeholder:text-[#7f8d99]"
                ></textarea>
              </div>
            </div>

            <button
              type="button"
              className="mt-[28px] flex h-[58px] min-w-[184px] items-center justify-center rounded-full bg-[#416d93] px-[30px] text-[16px] font-semibold text-white shadow-[0_12px_24px_rgba(65,109,147,0.25)]"
            >
              {t('Form.submit')}
            </button>
          </div>

          <div className="pt-[14px]">
            <h3 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#2e3943]">
              {t('Details.title')}
            </h3>

            <div className="mt-[34px] space-y-[34px]">
              <div className="flex items-start gap-[16px]">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] bg-[#a9d7ff] text-[#416d93]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[22px] w-[22px] fill-none stroke-current [stroke-width:1.9]"
                  >
                    <path d="M12 21s6-5.8 6-11a6 6 0 1 0-12 0c0 5.2 6 11 6 11Z" />
                    <circle cx="12" cy="10" r="2.3" />
                  </svg>
                </div>

                <div>
                  <h4 className="text-[18px] font-semibold leading-[1.2] text-[#2f3943]">
                    {t('Details.studio')}
                  </h4>
                  <p className="mt-[6px] text-[16px] leading-[1.55] text-[#707b86]">
                    {t('Details.address1')}
                    <br />
                    {t('Details.address2')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-[16px]">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] bg-[#a9d7ff] text-[#416d93]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[22px] w-[22px] fill-none stroke-current [stroke-width:1.9]"
                  >
                    <path d="M21 16.2v2a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.4 17.4 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3 4a1.8 1.8 0 0 1 1.8-2h2a1.8 1.8 0 0 1 1.8 1.5c.1.8.3 1.5.6 2.2a1.8 1.8 0 0 1-.4 1.9l-.9.9a14.5 14.5 0 0 0 5.7 5.7l.9-.9a1.8 1.8 0 0 1 1.9-.4c.7.3 1.4.5 2.2.6A1.8 1.8 0 0 1 21 16.2Z" />
                  </svg>
                </div>

                <div>
                  <h4 className="text-[18px] font-semibold leading-[1.2] text-[#2f3943]">
                    {t('Details.call')}
                  </h4>
                  <p className="mt-[6px] text-[16px] leading-[1.55] text-[#707b86]">
                    {t('Details.phone')}
                  </p>
                  <p className="mt-[3px] text-[13px] leading-[1.45] text-[#a0a9b2]">
                    {t('Details.hours')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-[16px]">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[14px] bg-[#a9d7ff] text-[#416d93]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[22px] w-[22px] fill-none stroke-current [stroke-width:1.9]"
                  >
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="m4.5 7 7.5 6 7.5-6" />
                  </svg>
                </div>

                <div>
                  <h4 className="text-[18px] font-semibold leading-[1.2] text-[#2f3943]">
                    {t('Details.email')}
                  </h4>
                  <p className="mt-[6px] text-[16px] leading-[1.55] text-[#707b86]">
                    {t('Details.emailAddress')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-[34px] flex items-center gap-[14px]">
              <button
                type="button"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#d7e1ea] bg-white text-[#66727d]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[20px] w-[20px] fill-none stroke-current [stroke-width:1.9]"
                >
                  <circle cx="18" cy="5" r="2.2" />
                  <circle cx="6" cy="12" r="2.2" />
                  <circle cx="18" cy="19" r="2.2" />
                  <path d="M8 11l8-4" />
                  <path d="M8 13l8 4" />
                </svg>
              </button>

              <button
                type="button"
                className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#d7e1ea] bg-white text-[#66727d]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[20px] w-[20px] fill-none stroke-current [stroke-width:1.9]"
                >
                  <circle cx="12" cy="12" r="8.2" />
                  <path d="M12 3.8c2.2 2.2 3.5 5.1 3.5 8.2S14.2 18 12 20.2C9.8 18 8.5 15.1 8.5 12S9.8 6 12 3.8Z" />
                  <path d="M4 12h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="flex justify-center items-center bg-[#f1f4f8] px-[100px] py-[30px]">
        <img className="w-full" src={img33.src} alt="" />
      </section>

      <section className="bg-[#f3f4f6] py-10 md:py-16">
        <div className="max-w-[1050px] mx-auto px-4">
          <div className="text-center mb-10">
            <p className="text-[13px] font-semibold tracking-[2px] uppercase text-[#2f5d7c]">
              {t('FAQ.badge')}
            </p>
            <h2 className="mt-3 text-[34px] md:text-[52px] leading-tight font-semibold text-[#2f3439]">
              {t('FAQ.title')}
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-[#eef1f4] rounded-[20px] px-6 md:px-8 py-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[22px] font-semibold text-[#2f3439]">
                  {t('FAQ.q1')}
                </h3>
                <svg
                  className="w-5 h-5 text-[#5f6871] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </div>
              <p className="mt-6 max-w-[870px] text-[16px] leading-[1.9] text-[#6b7280]">
                {t('FAQ.a1')}
              </p>
            </div>

            <div className="bg-[#eef1f4] rounded-[20px] px-6 md:px-8 py-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[22px] font-semibold text-[#2f3439]">
                  {t('FAQ.q2')}
                </h3>
                <svg
                  className="w-5 h-5 text-[#5f6871] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </div>
              <p className="mt-6 max-w-[870px] text-[16px] leading-[1.9] text-[#6b7280]">
                {t('FAQ.a2')}
              </p>
            </div>

            <div className="bg-[#eef1f4] rounded-[20px] px-6 md:px-8 py-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[22px] font-semibold text-[#2f3439]">
                  {t('FAQ.q3')}
                </h3>
                <svg
                  className="w-5 h-5 text-[#5f6871] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </div>
              <p className="mt-6 max-w-[870px] text-[16px] leading-[1.9] text-[#6b7280]">
                {t('FAQ.a3')}
              </p>
            </div>

            <div className="bg-[#eef1f4] rounded-[20px] px-6 md:px-8 py-7">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[22px] font-semibold text-[#2f3439]">
                  {t('FAQ.q4')}
                </h3>
                <svg
                  className="w-5 h-5 text-[#5f6871] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </div>
              <p className="mt-6 max-w-[870px] text-[16px] leading-[1.9] text-[#6b7280]">
                {t('FAQ.a4')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
