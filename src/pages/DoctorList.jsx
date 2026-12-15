import ContentHeader from '../components/ContentHeader';
import Box from '../components/Box';

export default function DoctorList() {
  return (
    <>
      <ContentHeader title="Doctor List" subtitle="รายชื่อแพทย์" />
      <section className="content">
        <Box title="Doctor List">
          <p className="placeholder">หน้าว่าง (mockup)</p>
        </Box>
      </section>
    </>
  );
}
