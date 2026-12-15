import { useEffect, useState } from 'react';
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle, List, ListItemButton, Radio,
} from '@mui/material';

// Modal ยืนยันการเลือกแพทย์จากผลการค้นหา (กันกรณีชื่อซ้ำ)
export default function SelectDoctorDialog({ results, onConfirm, onClose }) {
  const [selected, setSelected] = useState(null);
  const open = results.length > 0;

  useEffect(() => {
    // ถ้าเจอคนเดียว เลือกไว้ให้เลย แต่ยังต้องกดยืนยัน
    setSelected(results.length === 1 ? results[0].code : null);
  }, [results]);

  const confirm = () => onConfirm(results.find((d) => d.code === selected));

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ pb: 0.5 }}>เลือกแพทย์ที่ต้องการแก้ไข</DialogTitle>
      <DialogContent dividers sx={{ p: 0 }}>
        <p className="dialog-hint">พบ {results.length} รายการ — ข้อมูลในฟอร์มจะถูกแทนที่ด้วยข้อมูลของแพทย์ที่เลือก</p>
        <List disablePadding>
          {results.map((d) => (
            <ListItemButton
              key={d.code}
              selected={selected === d.code}
              onClick={() => setSelected(d.code)}
              onDoubleClick={() => onConfirm(d)}
              divider
            >
              <Radio size="small" checked={selected === d.code} tabIndex={-1} sx={{ ml: -1 }} />
              <div className="search-option">
                <span className="search-code">{d.code}</span>
                <div>
                  <div>{d.title}{d.firstTh} {d.lastTh}</div>
                  <small>{d.firstEn} {d.lastEn} · {d.license} · {d.specialty} · {d.department}</small>
                </div>
              </div>
            </ListItemButton>
          ))}
        </List>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>ยกเลิก</Button>
        <Button variant="contained" disabled={!selected} onClick={confirm}>ยืนยัน</Button>
      </DialogActions>
    </Dialog>
  );
}
