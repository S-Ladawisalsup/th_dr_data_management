import { useMemo, useState } from 'react';
import {
  Button, Chip, FormControl, IconButton, InputAdornment, InputLabel, MenuItem, Select,
  Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow, TextField, Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import ContentHeader from '../components/ContentHeader';
import Box from '../components/Box';
import { departments, doctors } from '../data';

const statusMap = {
  active: { label: 'ปฏิบัติงาน', color: 'success' },
  leave: { label: 'ลา', color: 'warning' },
  inactive: { label: 'ไม่ปฏิบัติงาน', color: 'default' },
};

export default function DoctorList() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('all');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const rows = useMemo(
    () => doctors.filter((d) =>
      (dept === 'all' || d.dept === dept) &&
      [d.id, d.license, d.name, d.phone].some((v) => v.toLowerCase().includes(q.toLowerCase()))
    ),
    [q, dept]
  );

  return (
    <>
      <ContentHeader title="Doctor List" subtitle="รายชื่อแพทย์" />
      <section className="content">
        <div className="info-boxes">
          <InfoBox color="#00897b" label="แพทย์ทั้งหมด" value={doctors.length} />
          <InfoBox color="#00a65a" label="ปฏิบัติงาน" value={doctors.filter((d) => d.status === 'active').length} />
          <InfoBox color="#f39c12" label="ลา" value={doctors.filter((d) => d.status === 'leave').length} />
          <InfoBox color="#999" label="ไม่ปฏิบัติงาน" value={doctors.filter((d) => d.status === 'inactive').length} />
        </div>

        <Box
          title="รายชื่อแพทย์"
          tools={
            <Button size="small" variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/register')}>
              เพิ่มแพทย์
            </Button>
          }
        >
          <div className="filter-row">
            <FormControl sx={{ maxWidth: { sm: 240 } }}>
              <InputLabel>แผนก</InputLabel>
              <Select label="แผนก" value={dept} onChange={(e) => { setDept(e.target.value); setPage(0); }}>
                <MenuItem value="all">ทั้งหมด</MenuItem>
                {departments.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
              </Select>
            </FormControl>
            <TextField
              sx={{ maxWidth: { sm: 300 } }}
              placeholder="ค้นหา รหัส / ชื่อ / เลข ว."
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(0); }}
              slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
            />
          </div>

          <TableContainer>
            <Table size="small" className="table-striped">
              <TableHead>
                <TableRow>
                  <TableCell>รหัส</TableCell>
                  <TableCell>เลข ว.</TableCell>
                  <TableCell>ชื่อ-นามสกุล</TableCell>
                  <TableCell>แผนก</TableCell>
                  <TableCell>โทรศัพท์</TableCell>
                  <TableCell>สถานะ</TableCell>
                  <TableCell align="center">จัดการ</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((d) => (
                  <TableRow key={d.id} hover>
                    <TableCell>{d.id}</TableCell>
                    <TableCell>{d.license}</TableCell>
                    <TableCell>{d.name}</TableCell>
                    <TableCell>{d.dept}</TableCell>
                    <TableCell>{d.phone}</TableCell>
                    <TableCell>
                      <Chip size="small" label={statusMap[d.status].label} color={statusMap[d.status].color} />
                    </TableCell>
                    <TableCell align="center" sx={{ whiteSpace: 'nowrap' }}>
                      <Tooltip title="ดูข้อมูล"><IconButton size="small" color="primary"><VisibilityIcon fontSize="small" /></IconButton></Tooltip>
                      <Tooltip title="แก้ไข"><IconButton size="small" color="warning"><EditIcon fontSize="small" /></IconButton></Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow><TableCell colSpan={7} align="center">ไม่พบข้อมูล</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={rows.length}
            page={page}
            onPageChange={(_, p) => setPage(p)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => { setRowsPerPage(+e.target.value); setPage(0); }}
            rowsPerPageOptions={[5, 10, 25]}
            labelRowsPerPage="แสดง"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} จาก ${count}`}
          />
        </Box>
      </section>
    </>
  );
}

function InfoBox({ color, label, value }) {
  return (
    <div className="info-box">
      <span className="info-box-icon" style={{ background: color }}>{value}</span>
      <div className="info-box-content">
        <span className="info-box-text">{label}</span>
        <span className="info-box-number">{value} คน</span>
      </div>
    </div>
  );
}
