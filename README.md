# th_dr_data_management

Frontend mockup (React + Vite + MUI) สไตล์ AdminLTE2 ธีมเขียว Teal ฟอนต์ Kanit
สำหรับระบบจัดการข้อมูลแพทย์ของ "โรงพยาบาลธารใจ" (โรงพยาบาลสมมติ)

Demo: https://s-ladawisalsup.github.io/th_dr_data_management/

## คำสั่ง

```bash
npm install
npm run dev      # รัน local
npm run build    # build ไปที่ dist/
npm run deploy   # build + push ไป branch gh-pages
```

## หมายเหตุ
- ใช้ MUI `Select`, `TextField` แทน element ของ browser เพื่อให้ iOS Safari แสดงฟอนต์ Kanit ได้
- ใช้ `HashRouter` เพื่อให้ routing ทำงานบน GitHub Pages
