import React from "react";
import { useTranslations } from 'next-intl';

const Footer = () => {
  const t = useTranslations('Footer');
  
  return (
    <div className="flex px-[100px] flex justify-between items-center py-[20px]">
      <div>
        <p className="text-[#0C4A6E] font-bold text-[20px]">
          {t('brand')}
        </p>
        <p className="text-[gray]">
          {t('copyright')}
        </p>
      </div>
      <div className="flex gap-[20px]">
        <p className="text-[gray]">{t('privacy')}</p>
        <p className="text-[gray]">{t('terms')}</p>
        <p className="text-[gray]">{t('linkedin')}</p>
        <p className="text-[gray]">{t('instagram')}</p>
      </div>
    </div>
  );
};

export default Footer;
