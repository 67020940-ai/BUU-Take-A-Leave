# BUU Take A Leave — CLI-to-App Handoff & Codebase Context

เอกสารนี้รวบรวมบริบท สถาปัตยกรรม และข้อตกลงทั้งหมดที่ได้พัฒนาและปรับจูนไว้ใน **Antigravity CLI** เพื่อให้การทำงานต่อใน **Antigravity App** ลื่นไหลต่อเนื่อง 100%

---

## 1. ภาพรวมระบบ (System Overview)

- **ชื่อระบบ**: BUU Take A Leave (ระบบลาเรียนออนไลน์ มหาวิทยาลัยบูรพา)
- **โฟลเดอร์หลัก (Single Source of Truth)**: `/Users/jay/buu-e-leave`
- **GitHub Remote**: `https://github.com/67020940-ai/BUU-Take-A-Leave.git` (`main`)
- **พอร์ต Local Dev**: `http://localhost:3001` (`npm run dev`)
- **Design System**: ดูรายละเอียดเต็มใน [`design.md`](../design.md)
  - สไตล์ Hallmark `modern-minimal` (Utilitarian Academic OS)
  - สีหลัก BUU Purple (`#7749bc` / `--color-accent`), ฟอนต์ `Prompt` + `Plus Jakarta Sans`, หัวข้อตัวตรง (ห้ามใช้ italic), รองรับ Light / Dark Mode

---

## 2. แผนผังโครงสร้างไฟล์สำคัญ (Key Directory & File Map)

### `app/` (Next.js App Router)
- `app/login/` — หน้าเข้าสู่ระบบ (ตัดส่วน quick test accounts ออกแล้วเพื่อให้ดูเป็นทางการ)
- `app/student/` — ระบบฝั่งนิสิต
  - `student-dashboard.js`, `student-homepage-view.js` — หน้าหลักนิสิต (Workbench layout)
  - `leave/` — ฟอร์มยื่นใบลา แนบหลักฐาน ตรวจสอบโควตาและป้องกันการลาซ้ำวัน
  - `schedule/` — ตารางเรียนนิสิต
  - `history/` — ประวัติการลาและการเรียงลำดับล่าสุด
  - `stats/` — สถิติการเข้าเรียนและโควตาการลารายวิชาของนิสิต
- `app/teacher/` — ระบบฝั่งอาจารย์ผู้สอน
  - `teacher-dashboard.js` — หน้าหลักอาจารย์และการซิงค์ query params ข้ามการ์ดสรุปผล
  - `requests/` — รายการคำขอลาอนุมัติ/ไม่อนุมัติ/เพิกถอน พร้อมตัวกรองรายวิชา (`courseId`)
  - `schedule/` — ตารางสอนอาจารย์พร้อมตัวกรองภาคเรียนและค้นหา
  - `stats/` — สถิติเชิงลึก (Donut Chart, Bar Chart เปรียบเทียบกลุ่มเรียน 01 vs 02, คลิกแถวนิสิตเพื่อดูรายละเอียดการลา)
  - `history/`, `archive/`, `print/` — ประวัติการพิจารณาและหน้ารายงานสำหรับพิมพ์
- `app/admin/` — ระบบฝั่งผู้ดูแลระบบ (`admin-dashboard.js`) จัดการผู้ใช้ รายวิชา ตั๋วแจ้งปัญหา (Support Tickets) และระบบจำลองการเชื่อมต่อมหาวิทยาลัย
- `app/api/` — API Routes (`login`, `logout`, `leaves`, `courses`, `notifications`, `profile`, `avatar`, `support`, `teaching-materials`, `download`, `export`, `admin`)

### `components/`
- **Navigation & Shell**: `Header.js`, `Footer.js`, `BuuLogo.js`, `MobileBottomNav.js`, `ThemeToggle.js`
- **Role Sidebars & TopBars**: `StudentSidebar.js`, `StudentTopBar.js`, `TeacherSidebar.js`, `TeacherTopBar.js`, `AdminSidebar.js`, `AdminTopBar.js`
- **Timetables**: `StudentScheduleGrid.js`, `TeacherScheduleGrid.js`
- **Charts & Analytics**: `components/charts/` (Donut & Bar charts)
- **Modals & Shared UI**: `UserProfileModal.js` (Read-only showcase card), `SettingsModal.js`, `SupportModal.js`, `NotificationDetailModal.js`, `AttachmentPreview.js`, `TeachingMaterialsSection.js`, `LeaveHistoryList.js`, `CancelLeaveButton.js`

### `lib/` & `prisma/` & `scripts/`
- `lib/prisma.js` — Singleton `PrismaClient`
- `lib/db.js` — Data access layer หลัก (ปรับจูนแก้ปัญหา N+1 queries แล้ว มี short-TTL query cache พร้อม mutation invalidation)
- `lib/studentData.js`, `lib/teacherData.js`, `lib/leave-stats.js` — การคำนวณสถิติและเตรียมข้อมูลแต่ละบทบาท
- `lib/auth.js`, `lib/session.js`, `middleware.js` — ระบบยืนยันตัวตนและจัดการ session/route guard
- `prisma/schema.prisma` — โมเดลฐานข้อมูล PostgreSQL (`User`, `Course`, `Enrollment`, `LeaveRequest`, `Notification`, `Ticket`, `TeachingMaterial`) **ห้ามรัน migrate/push/seed โดยไม่ถามผู้ใช้ก่อน**
- `scripts/reset-test-data.js` — สคริปต์รีเซ็ตเฉพาะข้อมูลทดสอบ (`LeaveRequest`, `Ticket`, `Notification`) โดยสำรองข้อมูลลง `backups/` และรักษาข้อมูลหลัก (`User`, `Course`, `Enrollment`, `TeachingMaterial`) ไว้ 100%

---

## 3. ข้อตกลงและรายละเอียดสำคัญที่ปรับจูนไว้แล้ว (Established Invariants)

เวลาแก้ไขหรือต่อยอดในอนาคต **ต้องระวังไม่ให้กระทบสิ่งเหล่านี้**:

1. **ภาคการศึกษาปัจจุบัน (`1/2569`)**:
   - ค่าเริ่มต้นของระบบคือภาคเรียน `1/2569` และซ่อนภาคเรียนอนาคต `2/2569` ไม่ให้ปะปนในหน้าฟอร์มลา ตารางเรียน และสถิติปัจจุบัน
   - ตัวเลือกภาคเรียนและช่องค้นหาใน TopBar ซิงค์กับแท็บ `stats`, `history`, และ `schedule`
2. **ตารางเรียน / ตารางสอน (Responsive Schedule)**:
   - บน **Desktop**: แสดงเป็น Grid ตารางเวลา (`08:00 - 20:00`) ไม่มีช่องเวลาทับซ้อน ห้องเรียนใช้มาตรฐาน `QS2` และ `HUSO`
   - บน **Mobile**: แยกแสดงผลเป็น Agenda Cards อ่านง่าย ไม่บีบตาราง Desktop ลงจอเล็ก
3. **กราฟและหน้าสถิติอาจารย์ (`teacher/stats`)**:
   - **Donut Chart**: เรียงข้อมูลตามเข็มนาฬิกา (clockwise), ซ่อน Legend บน Desktop และแสดง Legend เฉพาะบน Mobile เท่านั้น พร้อมจัดระยะ vertical spacing / padding มาตรฐานเดียวกันกับแถบแจ้งเตือน
   - **Bar Chart**: เปรียบเทียบสถิติข้ามกลุ่มเรียน (Group 01 vs Group 02) โดยฐานแท่งกราฟยึดติดแกน X พอดี ไม่ลอย
   - **หมายเหตุใบลาที่ถูกเพิกถอน**: แสดงหมายเหตุใบลาที่ถูกเพิกถอน (revoked leaves note) ในกล่องภาพรวมการลาทั้งหมดของอาจารย์
   - **Student Drilldown**: คลิกที่แถวรายชื่อนิสิตเพื่อเปิด Modal ดูรายละเอียดใบลาแยกตามประเภทได้
4. **ระบบแจ้งเตือน & แจ้งปัญหา (Notifications & Support Tickets)**:
   - การส่งหรือตอบกลับ Support Ticket จะสร้างและซิงค์ Notification แบบ real-time
   - Background polling ตั้งความถี่ไว้ที่ `60 วินาที` และหยุดพักอัตโนมัติเมื่อแท็บไม่ได้เปิดใช้งาน (`document.hidden`) เพื่อประหยัดโหลดฐานข้อมูล
