import { useState } from 'react';
import {
  Alert, Button, FormControl, FormControlLabel, FormLabel, InputLabel,
  MenuItem, Radio, RadioGroup, Select, Snackbar, TextField,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import SaveIcon from '@mui/icons-material/Save';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ContentHeader from '../components/ContentHeader';
import Box from '../components/Box';
import { departments, titles } from '../data';

const empty = {
  title: '', firstName: '', lastName: '', license: '', department: '',
  specialty: '', phone: '', email: '', gender: 'male', startDate: '', note: '',
};

export default function Register() {
  const [form, setForm] = useState(empty);
  const [saved, setSaved] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <>
      <ContentHeader title="Register" subtitle="ลงทะเบียนแพทย์" />
      <section className="content">
        <form onSubmit={submit}>
          <Box
            title="ข้อมูลแพทย์"
            footer={
              <div className="btn-row">
                <Button variant="outlined" startIcon={<RestartAltIcon />} onClick={() => setForm(empty)}>
                  ล้างข้อมูล
                </Button>
                <Button type="submit" variant="contained" startIcon={<SaveIcon />}>
                  บันทึก
                </Button>
              </div>
            }
          >
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 3 }}>
                {/* ใช้ MUI Select แทน native <select> เพื่อให้ iOS แสดงฟอนต์ Kanit */}
                <FormControl required>
                  <InputLabel>คำนำหน้า</InputLabel>
                  <Select label="คำนำหน้า" value={form.title} onChange={set('title')}>
                    {titles.map((t) => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 4.5 }}>
                <TextField required label="ชื่อ" value={form.firstName} onChange={set('firstName')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4.5 }}>
                <TextField required label="นามสกุล" value={form.lastName} onChange={set('lastName')} />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField required label="เลขที่ใบอนุญาต (ว.)" value={form.license} onChange={set('license')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <FormControl required>
                  <InputLabel>แผนก</InputLabel>
                  <Select label="แผนก" value={form.department} onChange={set('department')}>
                    {departments.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField label="สาขาเฉพาะทาง" value={form.specialty} onChange={set('specialty')} />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField label="เบอร์โทรศัพท์" value={form.phone} onChange={set('phone')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField type="email" label="อีเมล" value={form.email} onChange={set('email')} />
              </Grid>
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  type="date" label="วันที่เริ่มงาน" value={form.startDate} onChange={set('startDate')}
                  slotProps={{ inputLabel: { shrink: true } }}
                />
              </Grid>

              <Grid size={12}>
                <FormControl>
                  <FormLabel>เพศ</FormLabel>
                  <RadioGroup row value={form.gender} onChange={set('gender')}>
                    <FormControlLabel value="male" control={<Radio size="small" />} label="ชาย" />
                    <FormControlLabel value="female" control={<Radio size="small" />} label="หญิง" />
                    <FormControlLabel value="other" control={<Radio size="small" />} label="ไม่ระบุ" />
                  </RadioGroup>
                </FormControl>
              </Grid>

              <Grid size={12}>
                <TextField multiline rows={3} label="หมายเหตุ" value={form.note} onChange={set('note')} />
              </Grid>
            </Grid>
          </Box>
        </form>
      </section>

      <Snackbar open={saved} autoHideDuration={3000} onClose={() => setSaved(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert severity="success" variant="filled" onClose={() => setSaved(false)}>
          บันทึกข้อมูลเรียบร้อย (mockup)
        </Alert>
      </Snackbar>
    </>
  );
}
