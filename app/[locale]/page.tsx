import React from "react";
import img1 from "../../../public/img1.svg";
import img8 from "../../../public/img8.svg";
import img9 from "../../../public/img9.svg";
import img10 from "../../../public/img10.svg";
import img11 from "../../../public/img11.svg";
import { useTranslations } from 'next-intl';

const Page = () => {
  const t = useTranslations('HomePage');

  return (
    <div>
      <section className="relative overflow-hidden bg-[#f7f9fc]">
        <div className="mx-auto flex min-h-screen items-center px-[100px] py-16">
          <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-8">
            <div className="max-w-[640px]">
              <div className="inline-flex rounded-full bg-[#cfe7ff] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4f7da0]">
                {t('Hero.tagline')}
              </div>

              <h1 className="mt-7 text-[48px] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#263238] sm:text-[58px] md:text-[68px] lg:text-[76px]">
                <span className="text-[#263238]">{t('Hero.title1')}</span>
                <span className="font-medium text-[#5f83a0]">{t('Hero.title2')}</span>
                <br />
                <span className="text-[#263238]">{t('Hero.title3')}</span>
              </h1>

              <p className="mt-8 max-w-[560px] text-[18px] leading-[1.6] text-[#6f7782] md:text-[19px]">
                {t('Hero.description')}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-8">
                <button className="inline-flex h-[54px] items-center justify-center rounded-full bg-[#4d7898] px-8 text-[16px] font-semibold text-white shadow-[0_10px_30px_rgba(77,120,152,0.25)] transition hover:bg-[#436d8c]">
                  {t('Hero.cta1')}
                </button>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#4d7898] transition hover:text-[#3f6480]"
                >
                  {t('Hero.cta2')}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M3.75 10a.75.75 0 0 1 .75-.75h9.69l-3.22-3.22a.75.75 0 1 1 1.06-1.06l4.5 4.5a.75.75 0 0 1 0 1.06l-4.5 4.5a.75.75 0 1 1-1.06-1.06l3.22-3.22H4.5a.75.75 0 0 1-.75-.75Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div className="relative mx-auto flex h-[540px] w-full max-w-[560px] items-center justify-center sm:h-[620px] lg:h-[700px] lg:max-w-[620px]">
              <div className="absolute right-0 top-0 w-[82%] overflow-hidden rounded-[28px] ">
                <img
                  src="/img1.svg"
                  alt="Main visual"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute bottom-[8%] left-[6%] z-10 w-[48%]  overflow-hidden rounded-[24px] sm:left-[10%]">
                <img
                  src="/img2.svg"
                  alt="Secondary visual"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f7fb] px-[100px] py-20">
        <div className="mx-auto max-w-[1280px]">
          <div className="text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.28em] text-[#6f90ac]">
              {t('Process.tagline')}
            </p>

            <h2 className="mt-4 text-[40px] font-bold tracking-[-0.04em] text-[#2d343a] sm:text-[48px] md:text-[58px]">
              {t('Process.title')}
            </h2>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-14 md:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-16 xl:gap-24">
            <div className="relative">
              <div className="mb-3 text-[78px] font-bold leading-none tracking-[-0.05em] text-[#e6ebf0] md:text-[88px]">
                01
              </div>

              <h3 className="text-[30px] font-semibold tracking-[-0.03em] text-[#2f363c]">
                {t('Process.step1Title')}
              </h3>

              <p className="mt-4 max-w-[320px] text-[18px] leading-[1.65] text-[#707983]">
                {t('Process.step1Desc')}
              </p>
            </div>

            <div className="relative">
              <div className="mb-3 text-[78px] font-bold leading-none tracking-[-0.05em] text-[#e6ebf0] md:text-[88px]">
                02
              </div>

              <h3 className="text-[30px] font-semibold tracking-[-0.03em] text-[#2f363c]">
                {t('Process.step2Title')}
              </h3>

              <p className="mt-4 max-w-[330px] text-[18px] leading-[1.65] text-[#707983]">
                {t('Process.step2Desc')}
              </p>
            </div>

            <div className="relative">
              <div className="mb-3 text-[78px] font-bold leading-none tracking-[-0.05em] text-[#e6ebf0] md:text-[88px]">
                03
              </div>

              <h3 className="text-[30px] font-semibold tracking-[-0.03em] text-[#2f363c]">
                {t('Process.step3Title')}
              </h3>

              <p className="mt-4 max-w-[330px] text-[18px] leading-[1.65] text-[#707983]">
                {t('Process.step3Desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-[#f7f9fc] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-6 lg:px-8">
          <div className="mb-8 grid gap-8 lg:mb-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#6b8bb0]">
                {t('Capabilities.tagline')}
              </p>
              <h2 className="max-w-[760px] text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#2f3942] sm:text-[44px] lg:text-[58px]">
                {t('Capabilities.title')}
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pt-1">
              <p className="max-w-[360px] text-[18px] leading-[1.55] tracking-[-0.02em] text-[#6d7680]">
                {t('Capabilities.description')}
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12 lg:grid-rows-[220px_192px]">
            <article className="overflow-hidden rounded-[22px] bg-white px-8 pb-8 pt-8 shadow-[0_1px_2px_rgba(16,24,40,0.02),0_8px_24px_rgba(15,23,42,0.03)] lg:col-span-6 lg:row-span-2">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#bfe0ff]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6 text-[#416b94]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 3.8l1.15 3.05L16.2 8l-3.05 1.15L12 12.2l-1.15-3.05L7.8 8l3.05-1.15L12 3.8Zm-5.4 8.7.7 1.85 1.85.7-1.85.7-.7 1.85-.7-1.85-1.85-.7 1.85-.7.7-1.85Zm10.8 1.1.92 2.42 2.42.92-2.42.92-.92 2.42-.92-2.42-2.42-.92 2.42-.92.92-2.42Z" />
                </svg>
              </div>

              <h3 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#37414a]">
                {t('Capabilities.feat1Title')}
              </h3>

              <p className="mt-4 max-w-[520px] text-[17px] leading-[1.65] tracking-[-0.015em] text-[#727b84]">
                {t('Capabilities.feat1Desc')}
              </p>

              <div className="relative mt-12 h-[188px] overflow-hidden rounded-[12px] bg-gradient-to-b from-[#c4e0f5] via-[#a7d0ee] to-[#8db9de]">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0)_38%)]"></div>

                <div className="absolute -bottom-2 left-[-6%] h-[110px] w-[58%] origin-bottom -rotate-[9deg] rounded-[8px] bg-[#0e669c] shadow-[0_16px_30px_rgba(0,55,105,0.18)]"></div>
                <div className="absolute bottom-[30px] left-[22%] h-[82px] w-[30%] origin-bottom rotate-[-14deg] bg-[linear-gradient(180deg,#5f8ba0,#9ab4bd)] opacity-80 [clip-path:polygon(18%_100%,100%_100%,86%_0,0_18%)]"></div>
                <div className="absolute -bottom-2 left-[43%] h-[112px] w-[31%] origin-bottom -rotate-[8deg] bg-[#005f98] [clip-path:polygon(0_100%,100%_100%,92%_0,10%_18%)]"></div>
                <div className="absolute -bottom-3 right-[-5%] h-[88px] w-[42%] origin-bottom -rotate-[14deg] bg-[#0774b5] [clip-path:polygon(0_100%,100%_100%,88%_6%,20%_20%)]"></div>
              </div>
            </article>

            <article className="rounded-[22px] bg-white px-8 py-8 shadow-[0_1px_2px_rgba(16,24,40,0.02),0_8px_24px_rgba(15,23,42,0.03)] lg:col-span-3">
              <div className="mb-8">
                <svg
                  viewBox="0 0 24 24"
                  className="h-8 w-8 text-[#54789a]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 7h11" />
                  <path d="M4 12h8" />
                  <path d="M4 17h6" />
                  <path d="M17.5 14.5 20 17l-5.5 5.5H12v-2.5L17.5 14.5Z" />
                </svg>
              </div>

              <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#3b454d]">
                {t('Capabilities.feat2Title')}
              </h3>

              <p className="mt-4 text-[16px] leading-[1.6] tracking-[-0.01em] text-[#7a838c]">
                {t('Capabilities.feat2Desc')}
              </p>
            </article>

            <article className="rounded-[22px] bg-white px-8 py-8 shadow-[0_1px_2px_rgba(16,24,40,0.02),0_8px_24px_rgba(15,23,42,0.03)] lg:col-span-3">
              <div className="mb-8">
                <svg
                  viewBox="0 0 24 24"
                  className="h-8 w-8 text-[#355f86]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3c3.6 0 6.5 2.8 6.5 6.2 0 2.7-1.7 4.8-3.9 6.9-1.4 1.3-2.6 2.7-2.6 4.9" />
                  <path d="M12 3C8.4 3 5.5 5.8 5.5 9.2c0 2.7 1.7 4.8 3.9 6.9 1.4 1.3 2.6 2.7 2.6 4.9" />
                  <path d="M8.5 20.5h7" />
                </svg>
              </div>

              <h3 className="text-[18px] font-semibold leading-[1.25] tracking-[-0.025em] text-[#3b454d]">
                {t('Capabilities.feat3Title')}
              </h3>

              <p className="mt-4 text-[16px] leading-[1.6] tracking-[-0.01em] text-[#7a838c]">
                {t('Capabilities.feat3Desc')}
              </p>
            </article>

            <article className="relative overflow-hidden rounded-[22px] bg-[#e9eef4] px-8 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] lg:col-span-6">
              <div className="flex h-full flex-col gap-6 sm:flex-row sm:items-center">
                <div className="relative flex h-[112px] w-[112px] shrink-0 items-center justify-center">
                  <div className="h-[96px] w-[96px] rounded-full bg-white shadow-[0_10px_20px_rgba(15,23,42,0.04)]"></div>

                  <div className="absolute left-[4px] top-[2px] flex h-9 w-9 items-center justify-center rounded-full bg-[#466f93] shadow-[0_8px_18px_rgba(48,89,128,0.18)]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5a7 7 0 1 0 7 7" />
                      <path d="M12 12 16.5 7.5" />
                    </svg>
                  </div>
                </div>

                <div className="max-w-[420px]">
                  <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#36414a]">
                    {t('Capabilities.feat4Title')}
                  </h3>

                  <p className="mt-3 text-[17px] leading-[1.65] tracking-[-0.015em] text-[#7b838b]">
                    {t('Capabilities.feat4Desc')}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="px-[100px] py-[40px]">
        <h1 className="text-center text-[30px] font-bold pb-[20px]">
          {t('Testimonials.title')}
        </h1>
        <div className="flex justify-between">
          <div className="w-[550px] shadow-2xl p-[30px] rounded-2xl flex flex-col gap-[20px]">
            <div className="flex gap-[5px]">
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
            </div>
            <p className="text-[20px]">
              {t('Testimonials.test1Quote')}
            </p>
            <div className="flex items-center gap-[10px]">
              <img src="/img9.svg" alt="" />
              <div>
                <p className="font-bold">{t('Testimonials.test1Name')}</p>
                <p>{t('Testimonials.test1Role')}</p>
              </div>
            </div>
          </div>
          <div className="w-[550px] shadow-2xl p-[30px] rounded-2xl flex flex-col gap-[20px]">
            <div className="flex gap-[5px]">
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
              <img src="/img8.svg" alt="" />
            </div>
            <p className="text-[20px]">
              {t('Testimonials.test2Quote')}
            </p>
            <div className="flex items-center gap-[10px]">
              <img src="/img10.svg" alt="" />
              <div>
                <p className="font-bold">{t('Testimonials.test2Name')}</p>
                <p>{t('Testimonials.test2Role')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-[100px] py-[40px]">
        <div className="bg-[url('/img11.svg')] bg-cover bg-center h-[500px] px-[100px] rounded-3xl flex flex-col justify-center items-center">
          <div className="flex flex-col gap-[20px] text-white">
            <h1 className="text-center text-[50px] font-bold">
              {t('CTA.title1')} <br /> {t('CTA.title2')}
            </h1>
            <p className="text-center">
              {t('CTA.description1')}
              <br />{t('CTA.description2')}
            </p>
            <div className="flex justify-center gap-[20px]">
              <button className="bg-white text-[#386382] px-[20px] py-[10px] rounded-full">
                {t('CTA.button1')}
              </button>
              <button className="bg-white text-[#386382] px-[20px] py-[10px] rounded-full">
                {t('CTA.button2')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
