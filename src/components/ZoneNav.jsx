import { useEffect, useRef, useState } from 'react';
import { Tooltip } from '@mui/material';

// ปุ่มลอยด้านซ้าย: คลิกแล้ว scroll ไปยัง zone นั้น และไฮไลต์ zone ที่กำลังดูอยู่
export default function ZoneNav({ zones, onSelect }) {
  const [active, setActive] = useState(zones[0]?.id);
  // ตอนกดปุ่มลัด ล็อก highlight ไว้ที่ zone ที่กดจนกว่าการ smooth scroll จะหยุด
  const lock = useRef(null);
  const lockTimer = useRef(0);

  useEffect(() => {
    // zone ที่ active = zone สุดท้ายที่ขอบบนเลื่อนผ่านใต้ header (sticky 50px) ไปแล้ว
    // ถ้า scroll จนสุดหน้า ให้ active zone สุดท้าย (เผื่อ zone ท้ายๆ สั้นจนขึ้นไปไม่ถึงด้านบน)
    const OFFSET = 50 + 20;
    let frame = 0;
    const update = () => {
      frame = 0;
      const els = zones.map((z) => document.getElementById(z.id)).filter(Boolean);
      if (!els.length) return;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = els[0].id;
      if (atBottom) current = els[els.length - 1].id;
      else for (const el of els) if (el.getBoundingClientRect().top <= OFFSET) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (lock.current) {
        clearTimeout(lockTimer.current);
        lockTimer.current = setTimeout(() => { lock.current = null; }, 150);
        return;
      }
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(lockTimer.current);
    };
  }, [zones]);

  const go = (id) => {
    onSelect?.(id);
    setActive(id);
    lock.current = id;
    clearTimeout(lockTimer.current);
    // กันกรณีกดแล้วไม่มีการ scroll เลย (zone อยู่ตำแหน่งนั้นอยู่แล้ว)
    lockTimer.current = setTimeout(() => { lock.current = null; }, 600);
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
