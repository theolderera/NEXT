import React from "react";
import img12 from "../../../public/img12.svg";
import img13 from "../../../public/img13.svg";
import img15 from "../../../public/img15.svg";
import img19 from "../../../public/img19.svg";
import img20 from "../../../public/img20.svg";
import img21 from "../../../public/img21.svg";
import img22 from "../../../public/img22.svg";
import img23 from "../../../public/img23.svg";
import img24 from "../../../public/img24.svg";
import img25 from "../../../public/img25.svg";
import img26 from "../../../public/img26.svg";
import { useTranslations } from 'next-intl';

const Page = () => {
  const t = useTranslations('AboutPage');

  return (
    <div>
      <section className="overflow-hidden bg-[#f8fbff] px-[100px] py-[80px]">
        <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-[60px] xl:grid-cols-[1fr_1.08fr]">
          <div className="max-w-[560px]">
            <span className="inline-flex h-[34px] items-center rounded-full bg-[#cfe6ff] px-[14px] text-[12px] font-bold uppercase tracking-[0.08em] text-[#456b8e]">
              {t('Story.badge')}
            </span>

            <h2 className="mt-[26px] text-[72px] font-bold leading-[0.94] tracking-[-0.04em] text-[#1f2a37]">
              <span className="block">{t('Story.title1')}</span>
              <span className="block text-[#6d93ba]">{t('Story.title2')}</span>
              <span className="block">{t('Story.title3')}</span>
            </h2>

            <p className="mt-[28px] max-w-[520px] text-[20px] leading-[1.7] text-[#5f6b79]">
              {t('Story.description')}
            </p>
          </div>

          <div className="relative flex justify-end">
            <div className="relative h-[760px] w-full max-w-[620px] overflow-hidden rounded-[18px]">
              <img
                src={img12.src}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute bottom-[-28px] left-[-42px] h-[255px] w-[255px] overflow-hidden rounded-[10px] border-[8px] border-white bg-white">
              <img
                src={img13.src}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fb] px-[100px] py-[80px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-[48px] text-center">
            <h2 className="text-[52px] font-semibold leading-[1.1] tracking-[-0.03em] text-[#26313a]">
              {t('Principles.title')}
            </h2>
            <p className="mt-[14px] text-[20px] leading-[1.6] text-[#6f7a85]">
              {t('Principles.description')}
            </p>
          </div>

          <div className="grid grid-cols-[1fr_2.05fr] gap-[24px]">
            <div className="rounded-[18px] bg-white p-[28px] shadow-[0_8px_30px_rgba(28,47,69,0.06)]">
              <div className="flex h-[36px] w-[36px] items-center justify-center text-[#4b7396]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[28px] w-[28px] fill-none stroke-current [stroke-width:1.8]"
                >
                  <path d="m12 3 1.4 4.1L17.5 8l-4.1 1.4L12 13.5l-1.4-4.1L6.5 8l4.1-.9L12 3Z" />
                  <path d="m18.5 3.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
                  <path d="m6 14 1 2.8L9.8 18 7 19l-1 2.8L5 19l-2.8-1L5 16.8 6 14Z" />
                </svg>
              </div>

              <h3 className="mt-[22px] text-[24px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#2f3943]">
                {t('Principles.p1Title')}
              </h3>

              <p className="mt-[18px] max-w-[260px] text-[18px] leading-[1.7] text-[#6d7782]">
                {t('Principles.p1Desc')}
              </p>

              <div className="mt-[28px] overflow-hidden rounded-[12px]">
                <img
                  src={img15.src}
                  alt=""
                  className="h-[210px] w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-[20px]">
              <div className="col-span-2 grid min-h-[230px] grid-cols-[1.15fr_0.95fr] rounded-[18px] bg-[#446f91] px-[32px] py-[28px] shadow-[0_8px_30px_rgba(28,47,69,0.06)]">
                <div className="flex flex-col justify-center">
                  <h3 className="text-[24px] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
                    {t('Principles.p2Title')}
                  </h3>

                  <p className="mt-[18px] max-w-[420px] text-[18px] leading-[1.7] text-white/70">
                    {t('Principles.p2Desc')}
                  </p>
                </div>

                <div className="flex items-center justify-end">
                  <div className="flex h-[150px] w-full max-w-[330px] items-center justify-center rounded-[12px] bg-white/8">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-[54px] w-[54px] fill-none stroke-white [stroke-width:1.8]"
                    >
                      <path d="m12 3 2.5 1.2 2.8-.3.9 2.6 2.3 1.6-1 2.5 1 2.5-2.3 1.6-.9 2.6-2.8-.3L12 21l-2.5-1.2-2.8.3-.9-2.6-2.3-1.6 1-2.5-1-2.5 2.3-1.6.9-2.6 2.8.3L12 3Z" />
                      <path d="m8.8 12.2 2.2 2.2 4.4-4.8" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="min-h-[190px] rounded-[18px] bg-[#dce7ef] px-[28px] py-[26px] shadow-[0_8px_30px_rgba(28,47,69,0.04)]">
                <div className="flex h-[28px] w-[28px] items-center justify-center text-[#4b7396]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-current"
                  >
                    <path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm8 1c-2.3 0-7 1.2-7 3.5V19h14v-2.5C23 14.2 18.3 13 16 13ZM8 13c-2.7 0-8 1.4-8 4v2h7v-2.5c0-1 .4-2.4 1.8-3.5-.3 0-.5 0-.8 0Z" />
                  </svg>
                </div>

                <h3 className="mt-[18px] text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#2f3943]">
                  {t('Principles.p3Title')}
                </h3>

                <p className="mt-[14px] max-w-[290px] text-[17px] leading-[1.65] text-[#6d7782]">
                  {t('Principles.p3Desc')}
                </p>
              </div>

              <div className="min-h-[190px] rounded-[18px] bg-white px-[28px] py-[26px] shadow-[0_8px_30px_rgba(28,47,69,0.04)]">
                <div className="flex h-[28px] w-[28px] items-center justify-center text-[#4b7396]">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[24px] w-[24px] fill-none stroke-current [stroke-width:1.8]"
                  >
                    <path d="M12 3.5c4.7 0 8.5 3.8 8.5 8.5S16.7 20.5 12 20.5 3.5 16.7 3.5 12V9.8l3-3h5.5" />
                    <path d="M10 8h4v4" />
                    <path d="m14 8-5.5 5.5" />
                  </svg>
                </div>

                <h3 className="mt-[18px] text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#2f3943]">
                  {t('Principles.p4Title')}
                </h3>

                <p className="mt-[14px] max-w-[300px] text-[17px] leading-[1.65] text-[#6d7782]">
                  {t('Principles.p4Desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8fbff] px-[100px] py-[80px]">
        <div className="mx-auto max-w-[1170px]">
          <h2 className="mb-[56px] text-[54px] font-semibold leading-[1.08] tracking-[-0.04em] text-[#2d3740]">
            {t('Timeline.title')}
          </h2>

          <div className="relative pl-[70px]">
            <div className="space-y-[72px]">
              <div className="relative flex gap-[28px]">
                <div className="relative flex w-[18px] justify-center">
                  <span className="relative z-[2] mt-[6px] flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#bfe0ff]">
                    <span className="h-[12px] w-[12px] rounded-full bg-[#3d6f98]"></span>
                  </span>
                  <span className="absolute left-1/2 top-[36px] h-[88px] w-px -translate-x-1/2 bg-[#e2e9f0]"></span>
                </div>

                <div className="pt-[2px]">
                  <div className="text-[16px] font-semibold leading-[24px] text-[#53789a]">
                    {t('Timeline.y1')}
                  </div>
                  <h3 className="mt-[2px] text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#313a43]">
                    {t('Timeline.y1Title')}
                  </h3>
                  <p className="mt-[10px] max-w-[760px] text-[16px] leading-[1.7] text-[#6f7b86]">
                    {t('Timeline.y1Desc')}
                  </p>
                </div>
              </div>

              <div className="relative flex gap-[28px]">
                <div className="relative flex w-[18px] justify-center">
                  <span className="relative z-[2] mt-[7px] h-[12px] w-[12px] rounded-full bg-[#b2bcc5]"></span>
                  <span className="absolute left-1/2 top-[30px] h-[96px] w-px -translate-x-1/2 bg-[#e2e9f0]"></span>
                </div>

                <div>
                  <div className="text-[16px] font-semibold leading-[24px] text-[#5f6973]">
                    {t('Timeline.y2')}
                  </div>
                  <h3 className="mt-[2px] text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#313a43]">
                    {t('Timeline.y2Title')}
                  </h3>
                  <p className="mt-[10px] max-w-[790px] text-[16px] leading-[1.7] text-[#6f7b86]">
                    {t('Timeline.y2Desc')}
                  </p>
                </div>
              </div>

              <div className="relative flex gap-[28px]">
                <div className="relative flex w-[18px] justify-center">
                  <span className="relative z-[2] mt-[7px] h-[12px] w-[12px] rounded-full bg-[#b2bcc5]"></span>
                  <span className="absolute left-1/2 top-[30px] h-[96px] w-px -translate-x-1/2 bg-[#e2e9f0]"></span>
                </div>

                <div>
                  <div className="text-[16px] font-semibold leading-[24px] text-[#5f6973]">
                    {t('Timeline.y3')}
                  </div>
                  <h3 className="mt-[2px] text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#313a43]">
                    {t('Timeline.y3Title')}
                  </h3>
                  <p className="mt-[10px] max-w-[820px] text-[16px] leading-[1.7] text-[#6f7b86]">
                    {t('Timeline.y3Desc')}
                  </p>
                </div>
              </div>

              <div className="relative flex gap-[28px]">
                <div className="relative flex w-[18px] justify-center">
                  <span className="relative z-[2] mt-[6px] flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#bfe0ff]">
                    <span className="h-[12px] w-[12px] rounded-full bg-[#3d6f98]"></span>
                  </span>
                </div>

                <div className="pt-[2px]">
                  <div className="text-[16px] font-semibold leading-[24px] text-[#53789a]">
                    {t('Timeline.y4')}
                  </div>
                  <h3 className="mt-[2px] text-[28px] font-semibold leading-[1.2] tracking-[-0.03em] text-[#313a43]">
                    {t('Timeline.y4Title')}
                  </h3>
                  <p className="mt-[10px] max-w-[820px] text-[16px] leading-[1.7] text-[#6f7b86]">
                    {t('Timeline.y4Desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f9fc] px-[100px] py-[80px]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-[44px] flex items-end justify-between">
            <div>
              <h2 className="text-[58px] font-semibold leading-[1.04] tracking-[-0.05em] text-[#2d3740]">
                {t('Team.title')}
              </h2>
              <p className="mt-[14px] text-[20px] leading-[1.6] text-[#6f7c88]">
                {t('Team.description')}
              </p>
            </div>

            <button
              type="button"
              className="flex items-center gap-[10px] text-[18px] font-medium leading-[24px] text-[#4c7698]"
            >
              <span>{t('Team.button')}</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[22px] w-[22px] fill-none stroke-current [stroke-width:1.8]"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-[34px]">
            <div className="w-full">
              <div className="overflow-hidden rounded-[14px] bg-[#dfe6ec]">
                <img
                  src={img19.src}
                  alt="Marcus Chen"
                  className="h-[390px] w-full object-cover grayscale"
                />
              </div>

              <div className="pt-[18px]">
                <h3 className="text-[18px] font-semibold leading-[1.3] text-[#313b44]">
                  Marcus Chen
                </h3>
                <p className="mt-[4px] text-[14px] font-medium leading-[20px] text-[#4c7698]">
                  {t('Team.role1')}
                </p>
              </div>
            </div>

            <div className="w-full">
              <div className="overflow-hidden rounded-[14px] bg-[#dfe6ec]">
                <img
                  src={img20.src}
                  alt="Elena Rodriguez"
                  className="h-[390px] w-full object-cover grayscale"
                />
              </div>

              <div className="pt-[18px]">
                <h3 className="text-[18px] font-semibold leading-[1.3] text-[#313b44]">
                  Elena Rodriguez
                </h3>
                <p className="mt-[4px] text-[14px] font-medium leading-[20px] text-[#4c7698]">
                  {t('Team.role2')}
                </p>
              </div>
            </div>

            <div className="w-full">
              <div className="overflow-hidden rounded-[14px] bg-[#dfe6ec]">
                <img
                  src={img21.src}
                  alt="Julian Vance"
                  className="h-[390px] w-full object-cover grayscale"
                />
              </div>

              <div className="pt-[18px]">
                <h3 className="text-[18px] font-semibold leading-[1.3] text-[#313b44]">
                  Julian Vance
                </h3>
                <p className="mt-[4px] text-[14px] font-medium leading-[20px] text-[#4c7698]">
                  {t('Team.role3')}
                </p>
              </div>
            </div>

            <div className="w-full">
              <div className="overflow-hidden rounded-[14px] bg-[#dfe6ec]">
                <img
                  src={img22.src}
                  alt="Sarah Jenkins"
                  className="h-[390px] w-full object-cover grayscale"
                />
              </div>

              <div className="pt-[18px]">
                <h3 className="text-[18px] font-semibold leading-[1.3] text-[#313b44]">
                  Sarah Jenkins
                </h3>
                <p className="mt-[4px] text-[14px] font-medium leading-[20px] text-[#4c7698]">
                  {t('Team.role4')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7fbff] px-[100px] py-[80px]">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-[44px] text-center">
            <h2 className="text-[58px] font-semibold leading-[1.04] tracking-[-0.05em] text-[#2f3942]">
              {t('Aesthetic.title')}
            </h2>
            <p className="mt-[12px] text-[20px] leading-[1.6] text-[#6f7b86]">
              {t('Aesthetic.description')}
            </p>
          </div>

          <div className="grid grid-cols-[1.02fr_1fr] gap-[18px]">
            <div className="overflow-hidden rounded-[14px] bg-[#dce7ef]">
              <img
                src={img23.src}
                alt=""
                className="h-[560px] w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-[14px]">
              <div className="overflow-hidden rounded-[14px] bg-[#16394a]">
                <img
                  src={img24.src}
                  alt=""
                  className="h-[204px] w-full object-cover"
                />
              </div>

              <div className="overflow-hidden rounded-[14px] bg-[#214f63]">
                <img
                  src={img25.src}
                  alt=""
                  className="h-[204px] w-full object-cover"
                />
              </div>

              <div className="col-span-2 overflow-hidden rounded-[14px] bg-[#cfdce6]">
                <img
                  src={img26.src}
                  alt=""
                  className="h-[342px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-[100px] py-[80px]">
        <div className="mx-auto max-w-[1170px] rounded-[32px] bg-[#eaf2f9] px-[40px] py-[72px] text-center">
          <h2 className="mx-auto max-w-[720px] text-[64px] font-semibold leading-[1.05] tracking-[-0.05em] text-[#2d3740]">
            {t('CTA.title')}
          </h2>

          <p className="mx-auto mt-[24px] max-w-[620px] text-[20px] leading-[1.65] text-[#6f7b86]">
            {t('CTA.description')}
          </p>

          <div className="mt-[34px] flex items-center justify-center gap-[16px]">
            <button
              type="button"
              className="flex h-[64px] min-w-[214px] items-center justify-center rounded-full bg-[#3f6f95] px-[34px] text-[18px] font-semibold text-white"
            >
              {t('CTA.btn1')}
            </button>

            <button
              type="button"
              className="flex h-[64px] min-w-[214px] items-center justify-center rounded-full bg-white px-[34px] text-[18px] font-semibold text-[#3f6f95]"
            >
              {t('CTA.btn2')}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
