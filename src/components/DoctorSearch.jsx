import { useState } from 'react';
import { Autocomplete, InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { MIN_SEARCH, searchDoctors } from '../mockDoctors';

// ค้นหาแพทย์ที่ลงทะเบียนแล้ว: พิมพ์ ≥ 3 ตัวอักษร แล้วเลือกจาก dropdown
export default function DoctorSearch({ onSelect }) {
  const [input, setInput] = useState('');
  const [open, setOpen] = useState(false);
  const tooShort = input.trim().length < MIN_SEARCH;

  return (
    <Autocomplete
      value={null}
      inputValue={input}
      onInputChange={(_, v, reason) => reason !== 'reset' && setInput(v)}
      onChange={(_, d) => {
        if (!d) return;
        onSelect(d);
        setInput('');
      }}
      options={searchDoctors(input)}
      filterOptions={(o) => o}
      open={open && !tooShort}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
      getOptionLabel={(d) => `${d.code} ${d.title}${d.firstTh} ${d.lastTh}`}
      isOptionEqualToValue={(a, b) => a.code === b.code}
      noOptionsText="ไม่พบข้อมูลแพทย์"
      blurOnSelect
      renderOption={({ key, ...props }, d) => (
        <li key={key} {...props}>
          <div className="search-option">
            <span className="search-code">{d.code}</span>
            <div>
              <div>{d.title}{d.firstTh} {d.lastTh}</div>
              <small>{d.firstEn} {d.lastEn} · {d.specialty} · {d.department}</small>
            </div>
          </div>
        </li>
      )}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="ค้นหาด้วย รหัสแพทย์ / ชื่อ / นามสกุล (ไทย หรือ อังกฤษ)"
          helperText={`พิมพ์อย่างน้อย ${MIN_SEARCH} ตัวอักษร`}
          InputProps={{
            ...params.InputProps,
            startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>,
          }}
        />
      )}
    />
  );
}
