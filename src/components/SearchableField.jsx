import { useRef } from 'react';
import { IconButton, InputAdornment, TextField, Tooltip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

// TextField ที่มีปุ่มค้นหาเล็กๆ ด้านขวา (กด Enter ในช่องก็ค้นหาได้)
export default function SearchableField({ field, onSearch, ...props }) {
  const ref = useRef(null);
  const search = () => onSearch?.(field, ref.current?.value ?? '');

  return (
    <TextField
      {...props}
      inputRef={ref}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          search();
        }
      }}
      slotProps={{
        ...props.slotProps,
        input: {
          ...props.slotProps?.input,
          endAdornment: (
            <InputAdornment position="end">
              <Tooltip title="ค้นหาแพทย์ที่ลงทะเบียนแล้ว">
                <IconButton size="small" edge="end" onClick={search} className="field-search-btn">
                  <SearchIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
