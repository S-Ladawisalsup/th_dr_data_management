import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Chip, FormControlLabel, Switch, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow,
} from '@mui/material';
import ListAltIcon from '@mui/icons-material/ListAlt';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import ContentHeader from '../components/ContentHeader';
import Box from '../components/Box';
import { isExpired, registeredDoctors } from '../mockDoctors';

export default function DoctorList() {
  const navigate = useNavigate();
  const [showExpired, setShowExpired] = useState(false);

  const rows = useMemo(
    () => registeredDoctors.filter((d) => showExpired || !isExpired(d)),
    [showExpired]
  );
  const expiredCount = registeredDoctors.filter((d) => isExpired(d)).length;

  // ดับเบิลคลิกแถว → ไปหน้า Register พร้อมเติมข้อมูลแพทย์คนนั้น
  const openEdit = (d) => navigate('/register', { state: { code: d.code } });

  return (
    <div className="page-fill">
      <ContentHeader title="Doctor List" subtitle="รายชื่อแพทย์" />
      <section className="content">
        <Box
          icon={<ListAltIcon fontSize="small" />}
          title={
            <>
              รายชื่อแพทย์
              <span className="count-label">ทั้งหมด {registeredDoctors.length} คน</span>
              {!showExpired && expiredCount > 0 && (
                <span className="count-sub">แสดง {rows.length} คน (ซ่อนที่ออกจากงาน {expiredCount} คน)</span>
              )}
            </>
          }
          className="box-fill"
          collapsible={false}
          tools={
            <FormControlLabel
              className="table-toggle"
              control={<Switch size="small" checked={showExpired} onChange={(e) => setShowExpired(e.target.checked)} />}
              label={`แสดงแพทย์ที่ออกจากงานแล้ว (${expiredCount})`}
            />
          }
        >
          <p className="table-hint">ดับเบิลคลิกที่แถวเพื่อเปิดข้อมูลแพทย์ในหน้า Register สำหรับแก้ไข</p>
          <TableContainer className="table-scroll">
            <Table size="small" stickyHeader className="table-striped doctor-table">
              <TableHead>
                <TableRow>
                  <TableCell width={120}>รหัสแพทย์</TableCell>
                  <TableCell>ชื่อ</TableCell>
                  <TableCell>แผนก</TableCell>
                  <TableCell align="center" width={150}>สถานะ HIS</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((d) => {
                  const expired = isExpired(d);
                  return (
                    <TableRow key={d.code} hover className={expired ? 'row-expired' : ''} onDoubleClick={() => openEdit(d)}>
                      <TableCell>{d.code}</TableCell>
                      <TableCell>
                        {d.title}{d.firstTh} {d.lastTh}
                        {expired && <Chip size="small" label="ออกจากงานแล้ว" sx={{ ml: 1, height: 20, fontSize: 11 }} />}
                      </TableCell>
                      <TableCell>{d.department}</TableCell>
                      <TableCell align="center">
                        {/* แสดงสถานะอย่างเดียว แก้ไขไม่ได้ */}
                        <Chip
                          size="small"
                          className={`his-badge ${d.his ? 'done' : 'pending'}`}
                          icon={d.his ? <CheckCircleIcon /> : <ScheduleIcon />}
                          label={d.his ? 'บันทึกแล้ว' : 'ยังไม่บันทึก'}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
                {rows.length === 0 && (
                  <TableRow><TableCell colSpan={4} align="center">ไม่พบข้อมูล</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </section>
    </div>
  );
}
