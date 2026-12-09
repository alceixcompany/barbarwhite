'use client';

import { useEffect, useState } from 'react';
import { hours } from '@/data/light';

/** Live open/closed badge, calculated in the shop's own time zone (America/New_York). */
export default function OpenStatus() {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      const parts = new Intl.DateTimeFormat('en-US', { timeZone: hours.timeZone, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      const h = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
      const m = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
      const now = h * 60 + m;
      const [oh, om] = hours.opens.split(':').map(Number);
      const [ch, cm] = hours.closes.split(':').map(Number);
      const isOpen = now >= oh * 60 + om && now < ch * 60 + cm;
      setText(isOpen ? 'Open now · until 7 PM' : 'Closed now · opens 8 AM');
    };
    update();
    const id = window.setInterval(update, 60000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="lx-open-status">{text ?? hours.short}</span>;
}
