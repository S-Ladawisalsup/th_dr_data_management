import { useState } from 'react';
import dayjs from 'dayjs';
import { Alert, Button, InputAdornment, TextField } from '@mui/material';
import EditNoteIcon from '@mui/icons-material/EditNote';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Grid from '@mui/material/Grid2';
import BadgeIcon from '@mui/icons-material/Badge';
import Box from '../../components/Box';
import SelectField from '../../components/SelectField';
import DateField from '../../components/DateField';
import SearchableField from '../../components/SearchableField';
import { banks, departments, doctorTypes, genders, specialties, titles } from '../../data';

// Zone 1: ประวัติ + ข้อมูลวิชาชีพ + บัญชีรับเงิน + ค่าตรวจ
export default function ProfileZone({ doctor, onSearch, onNew, ...props }) {
  const d = doctor ?? {};
  const date = (v) => (v ? dayjs(v) : null);
  const [startDate, setStartDate] = useState(() => date(d.startDate));
  const [expireDate, setExpireDate] = useState(() => date(d.expireDate));
  return (
    <Box {...props} number="1" icon={<BadgeIcon fontSize="small" />} title="ประวัติและข้อมูลวิชาชีพ">
      {doctor && (
        <Alert
          severity="info"
          icon={<EditNoteIcon />}
          sx={{ mb: 2 }}
          action={<Button color="inherit" size="small" startIcon={<PersonAddIcon />} onClick={onNew}>ลงทะเบียนใหม่</Button>}
        >
          กำลังแก้ไขข้อมูล <b>{doctor.code} {doctor.title}{doctor.firstTh} {doctor.lastTh}</b>
        </Alert>
      )}
      <h4 className="section-label">
        ข้อมูลส่วนตัว
        <span className="section-hint">กดปุ่ม 🔍 ในช่อง รหัส / ชื่อ / นามสกุล เพื่อค้นหาแพทย์ที่ลงทะเบียนแล้ว (อย่างน้อย 3 ตัวอักษร)</span>
      </h4>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4, md: 3 }}>
          <SearchableField field="code" onSearch={onSearch} required label="รหัสแพทย์" placeholder="D0001" defaultValue={d.code ?? ''} />
        </Grid>
        <Grid size={{ sm: 8, md: 9 }} sx={{ display: { xs: 'none', sm: 'block' } }} />
        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
          <SelectField required label="คำนำหน้า" options={titles} defaultValue={d.title ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <SearchableField field="firstTh" onSearch={onSearch} required label="ชื่อ (ไทย)" defaultValue={d.firstTh ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <SearchableField field="lastTh" onSearch={onSearch} required label="นามสกุล (ไทย)" defaultValue={d.lastTh ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
          <TextField label="Title (EN)" defaultValue={d.titleEn ?? ''} placeholder="Dr." />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <SearchableField field="firstEn" onSearch={onSearch} label="First name (EN)" defaultValue={d.firstEn ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <SearchableField field="lastEn" onSearch={onSearch} label="Last name (EN)" defaultValue={d.lastEn ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <TextField required label="เลขบัตรประชาชน" defaultValue={d.nationalId ?? ''} placeholder="x-xxxx-xxxxx-xx-x" slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 17 } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <DateField label="วันเกิด" disableFuture defaultValue={date(d.birthDate)} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <SelectField label="เพศ" options={genders} defaultValue={d.gender ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="สัญชาติ" defaultValue={d.nationality ?? 'ไทย'} />
        </Grid>
      </Grid>

      <h4 className="section-label">ข้อมูลวิชาชีพ</h4>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField required label="เลขใบประกอบวิชาชีพ (ว.)" defaultValue={d.license ?? ''} placeholder="ว.12345" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SelectField required label="ประเภทแพทย์" options={doctorTypes} defaultValue={d.doctorType ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <DateField required label="วันเริ่มงาน (Start date)" value={startDate} onChange={setStartDate} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <DateField
            label="วันที่ออกจากงาน (Expire date)"
            value={expireDate}
            onChange={setExpireDate}
            minDate={startDate ?? undefined}
            slotProps={{
              textField: { fullWidth: true, size: 'small', helperText: 'เว้นว่างได้ ถ้ายังปฏิบัติงานอยู่' },
              actionBar: { actions: ['clear', 'cancel', 'accept'] },
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <SelectField required label="สาขาหลัก" options={specialties} defaultValue={d.specialty ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <TextField label="อนุสาขา / ความชำนาญเฉพาะ" defaultValue={d.subSpecialty ?? ''} placeholder="เช่น โรคหัวใจ, ผ่าตัดส่องกล้อง" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <SelectField required label="แผนก / คลินิก" options={departments} defaultValue={d.department ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, md: 12 }}>
          <TextField label="ภาษาที่สื่อสารได้" defaultValue={d.languages ?? ''} placeholder="เช่น ไทย, อังกฤษ, จีน" />
        </Grid>
      </Grid>

      <h4 className="section-label">ค่าตรวจและบัญชีรับเงิน</h4>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            required type="number" label="ราคาค่าตรวจเริ่มต้น" defaultValue={d.fee ?? ''}
            slotProps={{ input: { endAdornment: <InputAdornment position="end">บาท</InputAdornment> }, htmlInput: { min: 0, step: 50 } }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SelectField required label="ธนาคาร" options={banks} defaultValue={d.bank ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField required label="เลขที่บัญชี" defaultValue={d.accountNo ?? ''} placeholder="xxx-x-xxxxx-x" slotProps={{ htmlInput: { inputMode: 'numeric' } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField required label="ชื่อบัญชี" defaultValue={d.accountName ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="สาขาธนาคาร" defaultValue={d.bankBranch ?? ''} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="เลขประจำตัวผู้เสียภาษี" defaultValue={d.taxId ?? ''} slotProps={{ htmlInput: { inputMode: 'numeric' } }} />
        </Grid>
      </Grid>
    </Box>
  );
}
