import { DatePicker } from '@mui/x-date-pickers/DatePicker';

// MUI DatePicker (แทน <input type="date">) เพื่อให้ปฏิทินแสดงฟอนต์ Kanit บน iOS
// บนมือถือจะเปิดเป็น dialog ของ MUI โดยอัตโนมัติ
export default function DateField({ label, required, ...props }) {
  return (
    <DatePicker
      label={label}
      format="DD/MM/YYYY"
      slotProps={{
        textField: { required, fullWidth: true, size: 'small' },
        actionBar: { actions: ['clear', 'cancel', 'accept'] },
      }}
      {...props}
    />
  );
}
