import { useState } from 'react';
import { Button } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ContentHeader from '../components/ContentHeader';
import ProfileZone from './register/ProfileZone';
import ContactZone from './register/ContactZone';
import EducationZone from './register/EducationZone';
import ScheduleZone from './register/ScheduleZone';
import SettingZone from './register/SettingZone';

export default function Register() {
  // mockup: ยังไม่มีการบันทึกข้อมูลจริง / ปุ่มล้างข้อมูลใช้วิธี remount ฟอร์ม
  const [formKey, setFormKey] = useState(0);

  return (
    <>
      <ContentHeader title="Register" subtitle="ลงทะเบียนแพทย์" />
      <section className="content">
        <form key={formKey} onSubmit={(e) => e.preventDefault()}>
          <ProfileZone />
          <ContactZone />
          <EducationZone />
          <ScheduleZone />
          <SettingZone />

          <div className="form-actions">
            <Button variant="outlined" onClick={() => setFormKey((k) => k + 1)} startIcon={<RestartAltIcon />}>ล้างข้อมูล</Button>
            <Button type="submit" variant="contained" startIcon={<SaveIcon />}>บันทึก</Button>
          </div>
        </form>
      </section>
    </>
  );
}
