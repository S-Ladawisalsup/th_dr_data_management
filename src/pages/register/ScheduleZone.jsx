import { Button, IconButton, TextField, Tooltip } from '@mui/material';
import Grid from '@mui/material/Grid2';
import EventNoteIcon from '@mui/icons-material/EventNote';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Box from '../../components/Box';
import SelectField from '../../components/SelectField';
import useRows from './useRows';
import { departments, timeSlots, weekdays } from '../../data';

// Zone 4: วัน-เวลาออกตรวจ + หมายเหตุ
export default function ScheduleZone({ doctor, ...props }) {
  const data = doctor?.schedule ?? [];
  const { rows, add, remove } = useRows(Math.max(data.length, 1));

  return (
    <Box
      {...props}
      number="4"
      icon={<EventNoteIcon fontSize="small" />}
      title="วัน-เวลาออกตรวจ"
      tools={<Button size="small" variant="outlined" startIcon={<AddIcon />} onClick={add}>เพิ่มช่วงเวลา</Button>}
    >
      {rows.map((id, i) => {
        const r = data[id] ?? {};
        return (
        <div className="repeat-row" key={id}>
          <span className="repeat-index">{i + 1}</span>
          <Grid container spacing={2} sx={{ flex: 1 }}>
            <Grid size={{ xs: 12, sm: 4, md: 2 }}>
              <SelectField required label="วัน" options={weekdays} defaultValue={r.day ?? ''} />
            </Grid>
            <Grid size={{ xs: 6, sm: 4, md: 1.5 }}>
              <SelectField required label="เวลาเริ่ม" options={timeSlots} defaultValue={r.start ?? ''} />
            </Grid>
            <Grid size={{ xs: 6, sm: 4, md: 1.5 }}>
              <SelectField required label="เวลาสิ้นสุด" options={timeSlots} defaultValue={r.end ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <SelectField label="คลินิก / สถานที่ตรวจ" options={departments} defaultValue={r.clinic ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 1.5 }}>
              <TextField label="ห้องตรวจ" defaultValue={r.room ?? ''} />
            </Grid>
            <Grid size={{ xs: 12, md: 2.5 }}>
              <TextField label="หมายเหตุช่วงเวลา" defaultValue={r.note ?? ''} placeholder="เช่น เฉพาะสัปดาห์ที่ 1, 3" />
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

      <h4 className="section-label">หมายเหตุ</h4>
      <TextField
        multiline
        minRows={3}
        label="หมายเหตุเพิ่มเติม" defaultValue={doctor?.scheduleNote ?? ''}
        placeholder="เช่น งดตรวจช่วงประชุมวิชาการ, รับเฉพาะผู้ป่วยนัด, ต้องมีใบส่งตัว"
      />
    </Box>
  );
}
