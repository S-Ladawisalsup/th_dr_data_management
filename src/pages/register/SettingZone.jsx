import { FormControlLabel, Switch } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import Box from '../../components/Box';
import { displayChannels } from '../../data';

// Zone 5: ตั้งค่าการแสดงผลของแพทย์ในระบบต่างๆ
export default function SettingZone({ doctor, ...props }) {
  return (
    <Box {...props} number="5" icon={<TuneIcon fontSize="small" />} title="ตั้งค่าการแสดงผล">
      <div className="setting-grid">
        {displayChannels.map((c) => (
          <div className="setting-item" key={c.key}>
            <div>
              <div className="setting-label">{c.label}</div>
              <div className="setting-desc">{c.desc}</div>
            </div>
            <FormControlLabel
              sx={{ m: 0 }}
              control={<Switch defaultChecked={doctor ? !!doctor.display?.[c.key] : ['web', 'app', 'booking'].includes(c.key)} />}
              label=""
            />
          </div>
        ))}
      </div>
    </Box>
  );
}
