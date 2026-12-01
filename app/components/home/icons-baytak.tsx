import type { ReactElement } from 'react';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** أيقونات أجهزة منزلية SVG محلية. */
export const APPLIANCE_ICONS: Record<string, ReactElement> = {
  fridge: (<svg viewBox="0 0 64 64" {...S}><rect x="16" y="6" width="32" height="52" rx="4" /><path d="M16 26h32M22 14v6M22 34v10" /></svg>),
  washer: (<svg viewBox="0 0 64 64" {...S}><rect x="12" y="6" width="40" height="52" rx="4" /><circle cx="32" cy="36" r="13" /><path d="M20 14h6M42 14h2M25 38q7-8 14 0" /></svg>),
  microwave: (<svg viewBox="0 0 64 64" {...S}><rect x="6" y="14" width="52" height="36" rx="4" /><rect x="13" y="21" width="28" height="22" rx="2" /><path d="M48 24v0M48 32v0M48 40v0" /></svg>),
  blender: (<svg viewBox="0 0 64 64" {...S}><path d="M20 8h24l-4 32H24zM24 40l-2 10h20l-2-10M16 8h32" /><rect x="22" y="50" width="20" height="8" rx="2" /></svg>),
  kettle: (<svg viewBox="0 0 64 64" {...S}><path d="M16 52V30q0-14 16-14t16 14v22zM48 28h6q4 0 4 6t-6 8M28 14h8" /><path d="M14 52h36" /></svg>),
  vacuum: (<svg viewBox="0 0 64 64" {...S}><circle cx="26" cy="42" r="14" /><circle cx="26" cy="42" r="4" /><path d="M38 34l14-22h6M10 42H6" /></svg>),
  fan: (<svg viewBox="0 0 64 64" {...S}><circle cx="32" cy="26" r="4" /><path d="M32 22q-4-14 6-14t-6 14zM36 28q14 2 12 10t-12-10zM28 28q-12 6-18-2t18 2z" /><path d="M32 40v14M20 56h24" /></svg>),
  iron: (<svg viewBox="0 0 64 64" {...S}><path d="M8 44q0-18 22-18h10q16 0 16 18zM8 52h48M22 34v-6q0-8 8-8h6" /></svg>),
};
