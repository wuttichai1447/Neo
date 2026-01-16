# คู่มือทดสอบ Contact Form

## ✅ สิ่งที่ต้องเตรียม

1. ✅ Supabase credentials ตั้งค่าแล้วใน `api/contact.php`
2. ✅ ตาราง `contacts` สร้างแล้วใน Supabase
3. ✅ RLS Policy เปิดใช้งานแล้ว
4. ✅ Frontend form พร้อมใช้งาน

---

## 🧪 ขั้นตอนการทดสอบ

### 1. ทดสอบใน Local (XAMPP)

#### 1.1 เปิดเว็บไซต์
```
http://localhost/Neo/company1/index.html
```

#### 1.2 กรอกฟอร์มติดต่อ
- ไปที่ส่วน "ติดต่อเรา" (Contact Section)
- กรอกข้อมูล:
  - ชื่อ: `ทดสอบ`
  - นามสกุล: `ระบบ`
  - อีเมล: `test@example.com`
  - เบอร์โทรศัพท์: `089-123-4567`
  - ประเภทโครงการ: เลือกตามต้องการ
  - ข้อความ: `ทดสอบการส่งฟอร์มติดต่อ`

#### 1.3 กดส่ง
- กดปุ่ม "ส่งข้อความ"
- ควรเห็นข้อความ "ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็วที่สุด"
- ฟอร์มจะถูกล้างข้อมูล

#### 1.4 ตรวจสอบใน Supabase
1. ไปที่ Supabase Dashboard
2. Table Editor → `contacts`
3. ควรเห็นข้อมูลใหม่ที่เพิ่งส่งมา
4. ตรวจสอบว่า:
   - `first_name`, `last_name`, `email`, `message` ถูกต้อง
   - `created_at` มี timestamp
   - `ip_address` และ `user_agent` ถูกบันทึก

---

### 2. ทดสอบด้วย Browser DevTools

#### 2.1 เปิด Developer Tools
- กด `F12` หรือ `Ctrl+Shift+I`
- ไปที่แท็บ **Network**

#### 2.2 ส่งฟอร์มอีกครั้ง
- กรอกและส่งฟอร์ม
- ดูใน Network tab:
  - ควรเห็น request ไปที่ `contact.php`
  - Status code ควรเป็น `200 OK`
  - Response ควรเป็น: `{"success":true,"message":"Contact form submitted successfully"}`

#### 2.3 ตรวจสอบ Console
- ไปที่แท็บ **Console**
- ไม่ควรมี error messages

---

### 3. ทดสอบ Error Cases

#### 3.1 ทดสอบข้อมูลไม่ครบ
- ลบข้อมูลบางช่อง (เช่น ลบชื่อ)
- กดส่ง
- ควรเห็นข้อความ error: "กรุณากรอกข้อมูลให้ครบถ้วน"

#### 3.2 ทดสอบอีเมลไม่ถูกต้อง
- กรอกอีเมลผิดรูปแบบ (เช่น `test@`)
- กดส่ง
- ควรเห็นข้อความ error: "กรุณากรอกอีเมลให้ถูกต้อง"

---

### 4. ทดสอบ API โดยตรง (Optional)

#### 4.1 ใช้ curl (Command Line)
```bash
curl -X POST http://localhost/Neo/api/contact.php \
  -H "Content-Type: application/json" \
  -d "{\"firstName\":\"ทดสอบ\",\"lastName\":\"API\",\"email\":\"api@test.com\",\"phone\":\"089-999-9999\",\"projectType\":\"บ้านพักอาศัย + Home Energy Management\",\"message\":\"ทดสอบ API โดยตรง\"}"
```

#### 4.2 ใช้ Postman หรือ Insomnia
- Method: `POST`
- URL: `http://localhost/Neo/api/contact.php`
- Headers: `Content-Type: application/json`
- Body (JSON):
```json
{
  "firstName": "ทดสอบ",
  "lastName": "API",
  "email": "api@test.com",
  "phone": "089-999-9999",
  "projectType": "บ้านพักอาศัย + Home Energy Management",
  "message": "ทดสอบ API โดยตรง"
}
```

---

## 🔍 Checklist การทดสอบ

- [ ] ฟอร์มส่งข้อมูลสำเร็จ
- [ ] ข้อมูลถูกบันทึกลง Supabase
- [ ] แสดงข้อความสำเร็จหลังส่ง
- [ ] ฟอร์มถูกล้างข้อมูลหลังส่งสำเร็จ
- [ ] Validation ทำงานถูกต้อง (ข้อมูลไม่ครบ)
- [ ] Validation ทำงานถูกต้อง (อีเมลผิดรูปแบบ)
- [ ] ปุ่ม "ส่งข้อความ" เปลี่ยนเป็น "กำลังส่ง..." ขณะส่ง
- [ ] ไม่มี JavaScript errors ใน Console
- [ ] Network request ส่งสำเร็จ (Status 200)

---

## 🐛 Troubleshooting

### ปัญหา: ฟอร์มส่งไม่ได้
**ตรวจสอบ:**
1. เปิด Browser Console (F12) ดู error messages
2. ตรวจสอบว่า `contact-form.js` โหลดแล้วหรือไม่
3. ตรวจสอบ Network tab ว่า request ไปที่ URL ถูกต้อง

### ปัญหา: "Supabase credentials not configured"
**แก้ไข:**
- ตรวจสอบ `api/contact.php` บรรทัด 34
- ตรวจสอบว่าใส่ `SUPABASE_SERVICE_ROLE_KEY` ถูกต้อง

### ปัญหา: "Database error"
**แก้ไข:**
1. ตรวจสอบ Supabase Dashboard → Table Editor
2. ตรวจสอบว่า Policy `allow_service_role_only` ถูกสร้างแล้ว
3. ตรวจสอบว่า RLS เปิดใช้งาน

### ปัญหา: CORS Error
**แก้ไข:**
- ตรวจสอบว่า `api/contact.php` มี CORS headers:
  ```php
  header('Access-Control-Allow-Origin: *');
  ```

---

## 📝 หมายเหตุ

- สำหรับการทดสอบใน production (Vercel) ให้ทำตามขั้นตอนเดียวกัน แต่เปลี่ยน URL เป็น domain ของคุณ
- ข้อมูลทดสอบสามารถลบออกจาก Supabase ได้หลังจากทดสอบเสร็จ

