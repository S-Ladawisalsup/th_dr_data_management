import { Button, IconButton, TextField, Tooltip } from '@mui/material';
import Grid from '@mui/material/Grid2';
import SchoolIcon from '@mui/icons-material/School';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Box from '../../components/Box';
import SelectField from '../../components/SelectField';
import useRows from './useRows';
import { degreeLevels } from '../../data';

// Zone 3: ประวัติการศึกษา
export default function EducationZone({ doctor, ...props }) {
  const data = doctor?.education ?? [];
  const { rows, add, remove } = useRows(Math.max(data.length, 1));

  return (
    <Box
      {...props}
      number="3"
      icon={<SchoolIcon fontSize="small" />}
      title="ประวัติการศึกษา"
      tools={<Button size="small" variant="outlined" startIcon={<AddIcon />} onClick={add}>เพิ่มวุฒิการศึกษา</Button>}
    >
      {rows.map((id, i) => {
        const r = data[id] ?? {};
        return (
        <div className="repeat-row" key={id}>
          <span className="repeat-index">{i + 1}</span>
          <Grid container spacing={2} sx={{ flex: 1 }}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <SelectField required label="ระดับ / วุฒิ" options={degreeLevels} defaultValue={r.level ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField required label="สถาบัน" defaultValue={r.institute ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2 }}>
              <TextField label="ประเทศ" defaultValue={r.country ?? 'ไทย'} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
              <TextField label="สาขาวิชา" defaultValue={r.major ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 1.5 }}>
              <TextField label="ปีที่จบ (พ.ศ.)" defaultValue={r.year ?? ''} slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 4 } }} />
            </Grid>
          </Grid>
          <Tooltip title="ลบ">
            <span>
              <IconButton color="error" disabled={rows.length === 1} onClick={() => remove(id)}>
                <DeleteOutlineIcon />
              </IconButton>
            </span>
          </Tooltip>
        </div>
        );
      })}
    </Box>
  );
}
