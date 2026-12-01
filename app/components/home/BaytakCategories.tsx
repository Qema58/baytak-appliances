import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { APPLIANCE_ICONS } from './icons-baytak';

export interface BaytakCategoriesData {
  title?: string;
  subtitle?: string;
  [key: string]: unknown;
}

const CATS = [
  { k: 'fridge', ar: 'أجهزة المطبخ الكبيرة', en: 'Large kitchen' },
  { k: 'blender', ar: 'أجهزة المطبخ الصغيرة', en: 'Small kitchen' },
  { k: 'washer', ar: 'العناية بالملابس', en: 'Laundry care' },
  { k: 'vacuum', ar: 'تنظيف المنزل', en: 'Home cleaning' },
  { k: 'fan', ar: 'التكييف والتهوية', en: 'Cooling' },
  { k: 'kettle', ar: 'القهوة والشاي', en: 'Coffee & tea' },
];

export const BaytakCategories = memo(function BaytakCategories({ data }: { data: BaytakCategoriesData }) {
  return (
    <section className="baytak-categories">
      <div className="container">
        <header className="baytak-categories__head">
          <p className="baytak-kicker">{data.subtitle || 'تسوّق حسب القسم'}</p>
          <h2>{data.title || 'كل جهاز تحتاجه لبيتك'}</h2>
        </header>
        <div className="baytak-categories__grid">
          {CATS.map((c) => (
            <Link key={c.en} to="/" className="baytak-cat">
              <span className="ic">{APPLIANCE_ICONS[c.k]}</span>
              <strong>
                <span className="ar">{c.ar}</span>
                <span className="en">{c.en}</span>
              </strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});
