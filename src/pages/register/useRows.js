import { useRef, useState } from 'react';

// จัดการรายการแถวที่เพิ่ม/ลบได้ (เก็บแค่ id ไว้ใช้เป็น key)
export default function useRows(initial = 1) {
  const next = useRef(initial);
  const [rows, setRows] = useState(() => Array.from({ length: initial }, (_, i) => i));
  return {
    rows,
    add: () => setRows((r) => [...r, next.current++]),
    remove: (id) => setRows((r) => r.filter((x) => x !== id)),
  };
}
