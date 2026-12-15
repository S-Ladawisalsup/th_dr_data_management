import { useEffect, useState } from 'react';
import { Tooltip } from '@mui/material';

// ปุ่มลอยด้านซ้าย: คลิกแล้ว scroll ไปยัง zone นั้น และไฮไลต์ zone ที่กำลังดูอยู่
export default function ZoneNav({ zones, onSelect }) {
  const [active, setActive] = useState(zones[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-60px 0px -55% 0px' }
    );
    zones.forEach((z) => {
      const el = document.getElementById(z.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [zones]);

  const go = (id) => {
    onSelect?.(id);
    setActive(id);
    // รอให้ box ที่ถูกย่ออยู่เริ่มขยายก่อน แล้วค่อย scroll
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  return (
    <nav className="zone-nav" aria-label="ไปยังส่วนของฟอร์ม">
      {zones.map((z, i) => (
        <Tooltip key={z.id} title={z.label} placement="right" arrow>
          <button type="button" className={`zone-nav-btn ${active === z.id ? 'active' : ''}`} onClick={() => go(z.id)}>
            {i + 1}
          </button>
        </Tooltip>
      ))}
    </nav>
  );
}
