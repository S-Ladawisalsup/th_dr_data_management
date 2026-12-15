import { useState } from 'react';
import { Button } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import ContentHeader from '../components/ContentHeader';
import ZoneNav from '../components/ZoneNav';
import ProfileZone from './register/ProfileZone';
import ContactZone from './register/ContactZone';
import EducationZone from './register/EducationZone';
import ScheduleZone from './register/ScheduleZone';
import SettingZone from './register/SettingZone';

const zones = [
  { id: 'zone-1', label: 'ประวัติและข้อมูลวิชาชีพ', Component: ProfileZone },
  { id: 'zone-2', label: 'ที่อยู่และการติดต่อ', Component: ContactZone },
  { id: 'zone-3', label: 'ประวัติการศึกษา', Component: EducationZone },
  { id: 'zone-4', label: 'วัน-เวลาออกตรวจ', Component: ScheduleZone },
  { id: 'zone-5', label: 'ตั้งค่าการแสดงผล', Component: SettingZone },
];
const allOpen = (v) => Object.fromEntries(zones.map((z) => [z.id, v]));

export default function Register() {
  // mockup: ยังไม่มีการบันทึกข้อมูลจริง / ปุ่มล้างข้อมูลใช้วิธี remount ฟอร์ม
  const [formKey, setFormKey] = useState(0);
  const [open, setOpen] = useState(() => allOpen(true));

  return (
    <div className="register-page">
      <ZoneNav zones={zones} onSelect={(id) => setOpen((o) => ({ ...o, [id]: true }))} />

      <ContentHeader title="Register" subtitle="ลงทะเบียนแพทย์" />
      <section className="content">
        <div className="collapse-all">
          <Button size="small" startIcon={<UnfoldMoreIcon />} onClick={() => setOpen(allOpen(true))}>ขยายทั้งหมด</Button>
          <Button size="small" startIcon={<UnfoldLessIcon />} onClick={() => setOpen(allOpen(false))}>ย่อทั้งหมด</Button>
        </div>

        <form key={formKey} onSubmit={(e) => e.preventDefault()}>
          {zones.map(({ id, Component }) => (
            <Component
              key={id}
              id={id}
              open={open[id]}
              onToggle={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
            />
          ))}

          <div className="form-actions">
            <Button variant="outlined" onClick={() => setFormKey((k) => k + 1)} startIcon={<RestartAltIcon />}>ล้างข้อมูล</Button>
            <Button type="submit" variant="contained" startIcon={<SaveIcon />}>บันทึก</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
