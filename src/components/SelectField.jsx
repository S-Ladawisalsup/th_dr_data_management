import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from '@mui/material';

// MUI Select (แทน native <select>) เพื่อให้ iOS แสดงฟอนต์ Kanit
export default function SelectField({ label, options, required, helperText, defaultValue = '', ...props }) {
  return (
    <FormControl required={required}>
      <InputLabel>{label}</InputLabel>
      <Select label={label} defaultValue={defaultValue} MenuProps={{ PaperProps: { sx: { maxHeight: 320 } } }} {...props}>
        {options.map((o) => (
          <MenuItem key={o} value={o}>{o}</MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
}
