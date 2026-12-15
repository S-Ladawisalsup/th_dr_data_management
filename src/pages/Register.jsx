import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import ContentHeader from '../components/ContentHeader';
import ZoneNav from '../components/ZoneNav';
import SelectDoctorDialog from '../components/SelectDoctorDialog';
import { registeredDoctors, searchDoctors } from '../mockDoctors';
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
  // mockup: ยังไม่มีการบันทึกข้อมูลจริง / ฟอร์มเป็น uncontrolled จึงล้าง/เติมข้อมูลด้วยการ remount (เปลี่ยน key)
  const [formKey, setFormKey] = useState(0);
  const [open, setOpen] = useState(() => allOpen(true));
  const [doctor, setDoctor] = useState(null); // แพทย์ที่ถูกดึงมาแก้ไข (null = ลงทะเบียนใหม่)

  const load = (d) => {
    setDoctor(d);
    setFormKey((k) => k + 1);
    setOpen(allOpen(true));
  };

  // เปิดมาจากหน้า Doctor List (ดับเบิลคลิกแถว) → เติมข้อมูลแพทย์คนนั้นพร้อมแก้ไข
  const location = useLocation();
  useEffect(() => {
    const code = location.state?.code;
    const d = code && registeredDoctors.find((x) => x.code === code);
    load(d || null);
    window.scrollTo(0, 0);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  // ล้างข้อมูล: กลับเป็นฟอร์มลงทะเบียนใหม่ที่ว่างเปล่า (ยกเลิกแพทย์ที่ดึงมาแก้ไขด้วย)
  const clear = () => {
    load(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ค้นหาจาก field ที่กด: ถ้าไม่พบก็ไม่ต้องทำอะไร / ถ้าพบให้เปิด modal ยืนยัน
  const [results, setResults] = useState([]);
  const search = (field, value) => {
    const found = searchDoctors(field, value);
    if (found.length) setResults(found);
  };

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
              doctor={doctor}
              {...(id === 'zone-1' && { onSearch: search, onNew: () => load(null) })}
              open={open[id]}
              onToggle={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
            />
          ))}

          <div className="form-actions">
            <Button variant="outlined" onClick={clear} startIcon={<RestartAltIcon />}>ล้างข้อมูล</Button>
            <Button type="submit" variant="contained" startIcon={<SaveIcon />}>{doctor ? 'บันทึกการแก้ไข' : 'บันทึก'}</Button>
          </div>
        </form>
      </section>

      <SelectDoctorDialog
        results={results}
        onClose={() => setResults([])}
        onConfirm={(d) => {
          setResults([]);
          load(d);
        }}
      />
    </div>
  );
}
