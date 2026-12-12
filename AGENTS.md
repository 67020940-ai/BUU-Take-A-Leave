# BUU Take A Leave — Project Rules & Agent Instructions

ไฟล์นี้โหลดอัตโนมัติทุกครั้งที่เปิดโปรเจกต์ **BUU Take A Leave** (`/Users/jay/buu-e-leave`) ทั้งใน **Antigravity App** และ **Antigravity CLI**

---

## 1. Strict Safety & Surgical Edit Rules (กฎเหล็กห้ามละเมิดเด็ดขาด)

- **Surgical Edit Only**: แก้เฉพาะจุดที่ผู้ใช้สั่งเท่านั้น (เช่น CSS / การจัดวางหน้าเว็บ / ข้อความ / ฟีเจอร์เฉพาะจุดตามคำขอ)
- **ห้ามแก้ Logic เดิมโดยพลการ**: ห้ามเปลี่ยน business logic เดิมของระบบที่ไม่ได้สั่งแก้
- **ห้ามเปลี่ยนชื่อ**: ห้ามเปลี่ยนชื่อตัวแปร ชื่อฟังก์ชัน ชื่อ component หรือ API route เดิม
- **ห้าม Refactor**: ห้าม refactor โค้ดส่วนอื่น และห้ามลบโค้ดเดิมที่ไม่เกี่ยวข้องเด็ดขาด
- **Database Safety (ห้ามยุ่งฐานข้อมูลโดยพลการ)**:
  - ห้ามรันคำสั่งที่แก้ไขโครงสร้างหรือข้อมูลฐานข้อมูลโดยพลการ เช่น `prisma migrate`, `prisma db push`, `prisma migrate reset`, หรือ `seed`
  - ห้ามแตะต้องหรือแก้ไขไฟล์ `.env` เด็ดขาด
  - หากมีงานใดจำเป็นต้องเกี่ยวข้องกับการเชื่อมต่อฐานข้อมูล schema หรือมีความเสี่ยงที่จะทำให้เว็บล่ม **ต้องหยุดแล้วถามผู้ใช้ก่อนเสมอ ห้ามทำโดยพลการเด็ดขาด**

---

## 2. Workflow มาตรฐาน (รวมถึงคำสั่งลัด `"แก้ buu"`)

ไม่ว่าผู้ใช้จะพิมพ์ `"แก้ buu"` หรือสั่งแก้ไขโดยตรงในโปรเจกต์นี้ ให้ทำตามขั้นตอนนี้เสมอ:

1. **อ่านบริบทก่อนแก้**:
   - หากเกี่ยวข้องกับ UI / สี / ฟอนต์ / การจัดวาง ให้อ้างอิง [design.md](./design.md)
   - หากต้องการทราบโครงสร้างไฟล์ ประวัติฟีเจอร์ หรือข้อตกลงของระบบที่ทำไว้จาก CLI ให้อ่าน [docs/APP_HANDOFF_CONTEXT.md](./docs/APP_HANDOFF_CONTEXT.md)
2. **แก้ไขแบบ Surgical Edit**: แก้ไขโค้ดใน `/Users/jay/buu-e-leave` เฉพาะจุดที่ได้รับคำสั่ง
3. **ตรวจสอบความถูกต้อง**: ตรวจสอบ syntax / component imports / การแสดงผลเบื้องต้นให้เรียบร้อย (รัน dev server ได้ที่พอร์ต `3001`: `npm run dev`)
4. **ซิงค์ขึ้น GitHub ทุกครั้ง**: เมื่อแก้ไขและตรวจสอบเสร็จแล้ว ให้รัน `git add`, `git commit`, และ `git push origin main` ไปยัง `https://github.com/67020940-ai/BUU-Take-A-Leave.git` เพื่อให้ผู้ใช้นำไปใช้งานหรือ deploy ต่อได้ทันที

---

## 3. Quick Project Facts

- **Project Name**: BUU Take A Leave (ระบบลาเรียนออนไลน์ มหาวิทยาลัยบูรพา)
- **Canonical Workspace**: `/Users/jay/buu-e-leave` (หมายเหตุ: `/Users/jay/BUU-Take-A-Leave` เป็นโฟลเดอร์สำรองเก่า ห้ามสลับไปแก้ที่นั่น)
- **GitHub Repository**: `https://github.com/67020940-ai/BUU-Take-A-Leave.git` (branch: `main`)
- **Tech Stack**: Next.js 16 (App Router, JS) • React 19 • Tailwind CSS v4 • Prisma 6 (`postgresql`) • Chart.js (`react-chartjs-2`) • Lucide React
- **Dev Server**: `npm run dev` -> `http://localhost:3001`
