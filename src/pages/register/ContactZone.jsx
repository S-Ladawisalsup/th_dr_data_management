import { useState } from 'react';
import { Checkbox, FormControlLabel, TextField } from '@mui/material';
import Grid from '@mui/material/Grid2';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import Box from '../../components/Box';
import SelectField from '../../components/SelectField';
import { provinces } from '../../data';

function AddressFields({ disabled, value = {} }) {
  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <TextField disabled={disabled} label="ที่อยู่ (เลขที่ / อาคาร / ถนน)" defaultValue={value.address ?? ''} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField disabled={disabled} label="แขวง / ตำบล" defaultValue={value.subdistrict ?? ''} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField disabled={disabled} label="เขต / อำเภอ" defaultValue={value.district ?? ''} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <SelectField disabled={disabled} label="จังหวัด" options={provinces} defaultValue={value.province ?? ''} />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <TextField disabled={disabled} label="รหัสไปรษณีย์" defaultValue={value.zip ?? ''} slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 5 } }} />
      </Grid>
    </Grid>
  );
}

// Zone 2: ที่อยู่ / เบอร์โทร ที่ทำงานและบ้าน
export default function ContactZone({ doctor, ...props }) {
  const work = doctor?.work ?? {};
  const home = doctor?.home ?? {};
  const [sameAsWork, setSameAsWork] = useState(!!home.sameAsWork);

  return (
    <Box {...props} number="2" icon={<ContactPhoneIcon fontSize="small" />} title="ที่อยู่และการติดต่อ">
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <h4 className="section-label first">ที่ทำงาน</h4>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid size={12}>
              <TextField label="ชื่อสถานที่ทำงาน / หน่วยงาน" defaultValue={work.place ?? ''} placeholder="เช่น โรงพยาบาลธารใจ, คลินิก..." />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="เบอร์โทรที่ทำงาน" defaultValue={work.phone ?? ''} slotProps={{ htmlInput: { inputMode: 'tel' } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="เบอร์ต่อ (Ext.)" defaultValue={work.ext ?? ''} slotProps={{ htmlInput: { inputMode: 'numeric' } }} />
            </Grid>
          </Grid>
          <AddressFields value={work} />
        </Grid>

        <Grid size={{ xs: 12, lg: 6 }}>
          <h4 className="section-label first">
            บ้าน
            <FormControlLabel
              className="section-label-action"
              control={<Checkbox size="small" checked={sameAsWork} onChange={(e) => setSameAsWork(e.target.checked)} />}
              label="ใช้ที่อยู่เดียวกับที่ทำงาน"
            />
          </h4>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField required label="เบอร์มือถือ" defaultValue={home.mobile ?? ''} slotProps={{ htmlInput: { inputMode: 'tel' } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="เบอร์โทรบ้าน" defaultValue={home.phone ?? ''} slotProps={{ htmlInput: { inputMode: 'tel' } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField type="email" label="อีเมล" defaultValue={home.email ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="LINE ID" defaultValue={home.line ?? ''} />
            </Grid>
          </Grid>
          <AddressFields disabled={sameAsWork} value={home} />
        </Grid>
      </Grid>
    </Box>
  );
}
