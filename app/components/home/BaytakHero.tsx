import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { APPLIANCE_ICONS } from './icons-baytak';

export interface BaytakHeroData {
  title?: string;
  subtitle?: string;
  description?: string;
  button_text?: string;
  button_url?: string;
  second_button_text?: string;
  second_button_url?: string;
  [key: string]: unknown;
}

const GRID = [
  { k: 'fridge', ar: 'ثلاجات', en: 'Fridges' },
  { k: 'washer', ar: 'غسالات', en: 'Washers' },
  { k: 'microwave', ar: 'ميكروويف', en: 'Microwaves' },
  { k: 'blender', ar: 'خلاطات', en: 'Blenders' },
  { k: 'kettle', ar: 'غلايات', en: 'Kettles' },
  { k: 'vacuum', ar: 'مكانس', en: 'Vacuums' },
  { k: 'fan', ar: 'مراوح', en: 'Fans' },
  { k: 'iron', ar: 'مكاوي', en: 'Irons' },
];

export const BaytakHero = memo(function BaytakHero({ data }: { data: BaytakHeroData }) {
  const title = data.title || 'أجهزة تسهّل يومك';
  return (
    <section className="baytak-hero" aria-label={title}>
      <div className="container baytak-hero__grid">
        <div className="baytak-hero__copy">
          {data.subtitle && <p className="baytak-hero__badge">{data.subtitle}</p>}
          <h1 className="baytak-hero__title">{title}</h1>
          {data.description && <p className="baytak-hero__desc">{data.description}</p>}
          <div className="baytak-hero__actions">
            {data.button_text?.trim() && (
              <Link to={data.button_url || '#'} className="baytak-btn baytak-btn--orange">
                {data.button_text}
              </Link>
            )}
            {data.second_button_text?.trim() && (
              <Link to={data.second_button_url || '#'} className="baytak-btn baytak-btn--line">
                {data.second_button_text}
              </Link>
            )}
          </div>
          <ul className="baytak-hero__perks">
            <li>ضمان على الأجهزة</li>
            <li>توصيل لباب البيت</li>
            <li>تقسيط متاح</li>
          </ul>
        </div>
        <ul className="baytak-hero__icons" aria-label="Appliances">
          {GRID.map((g, i) => (
            <li key={g.k} style={{ ['--i' as string]: i }}>
              <span className="ic">{APPLIANCE_ICONS[g.k]}</span>
              <strong>
                <span className="ar">{g.ar}</span>
                <span className="en">{g.en}</span>
              </strong>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
