import { useState } from 'react';
import { Alert, Button } from '@mui/material';
import EditNoteIcon from '@mui/icons-material/EditNote';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import ContentHeader from '../components/ContentHeader';
import ZoneNav from '../components/ZoneNav';
import Box from '../components/Box';
import DoctorSearch from '../components/DoctorSearch';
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
  const [doctor, setDoctor] = useState(null); // แพทย์ที่ถูกดึงมาแก้ไข (null = ลงทะเบียนใหม่)

  const load = (d) => {
    setDoctor(d);
    setFormKey((k) => k + 1);
    setOpen(allOpen(true));
  };

  return (
    <div className="register-page">
      <ZoneNav zones={zones} onSelect={(id) => setOpen((o) => ({ ...o, [id]: true }))} />

      <ContentHeader title="Register" subtitle="ลงทะเบียนแพทย์" />
      <section className="content">
        <Box icon={<ManageSearchIcon fontSize="small" />} title="ค้นหาแพทย์ที่ลงทะเบียนแล้ว" collapsible={false}>
          <DoctorSearch onSelect={load} />
          {doctor && (
            <Alert
              severity="info"
              icon={<EditNoteIcon />}
              sx={{ mt: 2 }}
              action={<Button color="inherit" size="small" startIcon={<PersonAddIcon />} onClick={() => load(null)}>ลงทะเบียนใหม่</Button>}
            >
              กำลังแก้ไขข้อมูล <b>{doctor.code} {doctor.title}{doctor.firstTh} {doctor.lastTh}</b>
            </Alert>
          )}
        </Box>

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
              open={open[id]}
              onToggle={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}
            />
          ))}

          <div className="form-actions">
            <Button variant="outlined" onClick={() => setFormKey((k) => k + 1)} startIcon={<RestartAltIcon />}>ล้างข้อมูล</Button>
            <Button type="submit" variant="contained" startIcon={<SaveIcon />}>{doctor ? 'บันทึกการแก้ไข' : 'บันทึก'}</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
