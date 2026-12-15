import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Checkbox, Chip, FormControlLabel, Switch, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Tooltip,
} from '@mui/material';
import ListAltIcon from '@mui/icons-material/ListAlt';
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
          title="รายชื่อแพทย์"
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
                  <TableCell align="center" width={150}>บันทึกเข้า HIS แล้ว</TableCell>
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
                        <Tooltip title={d.his ? 'บันทึกเข้า HIS แล้ว' : 'ยังไม่ได้บันทึกเข้า HIS'}>
                          <span>
                            <Checkbox size="small" checked={!!d.his} disabled className="his-check" />
                          </span>
                        </Tooltip>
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
