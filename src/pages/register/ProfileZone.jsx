import { InputAdornment, TextField } from '@mui/material';
import Grid from '@mui/material/Grid2';
import BadgeIcon from '@mui/icons-material/Badge';
import Box from '../../components/Box';
import SelectField from '../../components/SelectField';
import { banks, departments, doctorTypes, genders, specialties, titles } from '../../data';

// Zone 1: ประวัติ + ข้อมูลวิชาชีพ + บัญชีรับเงิน + ค่าตรวจ
export default function ProfileZone() {
  return (
    <Box number="1" icon={<BadgeIcon fontSize="small" />} title="ประวัติและข้อมูลวิชาชีพ">
      <h4 className="section-label">ข้อมูลส่วนตัว</h4>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
          <SelectField required label="คำนำหน้า" options={titles} />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <TextField required label="ชื่อ (ไทย)" />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <TextField required label="นามสกุล (ไทย)" />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 2 }}>
          <TextField label="Title (EN)" placeholder="Dr." />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <TextField label="First name (EN)" />
        </Grid>
        <Grid size={{ xs: 12, sm: 4, md: 5 }}>
          <TextField label="Last name (EN)" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <TextField required label="เลขบัตรประชาชน" placeholder="x-xxxx-xxxxx-xx-x" slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 17 } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField type="date" label="วันเกิด" slotProps={{ inputLabel: { shrink: true } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 2 }}>
          <SelectField label="เพศ" options={genders} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="สัญชาติ" defaultValue="ไทย" />
        </Grid>
      </Grid>

      <h4 className="section-label">ข้อมูลวิชาชีพ</h4>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField required label="เลขใบประกอบวิชาชีพ (ว.)" placeholder="ว.12345" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="รหัสแพทย์ (ภายใน รพ.)" placeholder="D0001" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SelectField required label="ประเภทแพทย์" options={doctorTypes} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField type="date" label="วันที่เริ่มปฏิบัติงาน" slotProps={{ inputLabel: { shrink: true } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <SelectField required label="สาขาหลัก" options={specialties} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <TextField label="อนุสาขา / ความชำนาญเฉพาะ" placeholder="เช่น โรคหัวใจ, ผ่าตัดส่องกล้อง" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <SelectField required label="แผนก / คลินิก" options={departments} />
        </Grid>
        <Grid size={{ xs: 12, md: 12 }}>
          <TextField label="ภาษาที่สื่อสารได้" placeholder="เช่น ไทย, อังกฤษ, จีน" />
        </Grid>
      </Grid>

      <h4 className="section-label">ค่าตรวจและบัญชีรับเงิน</h4>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField
            required type="number" label="ราคาค่าตรวจเริ่มต้น"
            slotProps={{ input: { endAdornment: <InputAdornment position="end">บาท</InputAdornment> }, htmlInput: { min: 0, step: 50 } }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <SelectField required label="ธนาคาร" options={banks} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField required label="เลขที่บัญชี" placeholder="xxx-x-xxxxx-x" slotProps={{ htmlInput: { inputMode: 'numeric' } }} />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField required label="ชื่อบัญชี" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="สาขาธนาคาร" />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <TextField label="เลขประจำตัวผู้เสียภาษี" slotProps={{ htmlInput: { inputMode: 'numeric' } }} />
        </Grid>
      </Grid>
    </Box>
  );
}
