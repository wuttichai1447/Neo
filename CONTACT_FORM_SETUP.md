# คู่มือตั้งค่า Contact Form API

## ขั้นตอนที่ 1: ตั้งค่า Supabase Credentials

### 1.1 รับ Supabase URL และ Keys

1. ไปที่ Supabase Dashboard → Project Settings → API
2. คัดลอก:
   - **Project URL**: `https://idnlldzvlywccifrymfg.supabase.co`
   - **service_role key**: (อย่าใช้ anon key! ต้องใช้ service_role)

### 1.2 สำหรับ XAMPP (Local Development)

แก้ไขไฟล์ `api/contact.php` บรรทัด 22-23:

```php
$SUPABASE_URL = 'https://idnlldzvlywccifrymfg.supabase.co';
$SUPABASE_SERVICE_ROLE_KEY = 'your-service-role-key-here';
```

### 1.3 สำหรับ Vercel (Production)

1. ไปที่ Vercel Dashboard → Project → Settings → Environment Variables
2. เพิ่ม:
   - `SUPABASE_URL` = `https://idnlldzvlywccifrymfg.supabase.co`
   - `SUPABASE_SERVICE_ROLE_KEY` = `your-service-role-key`

---

## ขั้นตอนที่ 2: ทดสอบ API

### สำหรับ XAMPP:

```bash
# ทดสอบด้วย curl
curl -X POST http://localhost/Neo/api/contact.php \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "ทดสอบ",
    "lastName": "ระบบ",
    "email": "test@example.com",
    "phone": "089-123-4567",
    "projectType": "บ้านพักอาศัย",
    "message": "ทดสอบการส่งฟอร์ม"
  }'
```

### สำหรับ Vercel:

```bash
curl -X POST https://your-domain.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "ทดสอบ",
    "lastName": "ระบบ",
    "email": "test@example.com",
    "phone": "089-123-4567",
    "projectType": "บ้านพักอาศัย",
    "message": "ทดสอบการส่งฟอร์ม"
  }'
```

---

## ขั้นตอนที่ 3: เชื่อม Frontend

✅ **เสร็จแล้ว!** ฟอร์มถูกเชื่อมกับ API แล้ว

- `contact-form.js` - จัดการการส่งข้อมูล
- `company1/index.html` - มีฟอร์มพร้อมใช้งาน
- `company2/index.html` - มีฟอร์มพร้อมใช้งาน

---

## ขั้นตอนที่ 4: ทดสอบ

ดูคู่มือทดสอบใน `TESTING_GUIDE.md` สำหรับรายละเอียด

**ทดสอบด่วน:**
1. เปิด `http://localhost/Neo/company1/index.html`
2. กรอกฟอร์มติดต่อ
3. กดส่ง
4. ตรวจสอบใน Supabase Table Editor

---

## Security Checklist

- ✅ ใช้ service_role key เฉพาะใน backend (ไม่เผยใน frontend)
- ✅ Validate ข้อมูลทั้ง client และ server
- ⚠️ ควรเพิ่ม reCAPTCHA (optional)
- ⚠️ ควรเพิ่ม rate limiting (optional)
- ⚠️ ควรเพิ่ม email notification (optional)

---

## Troubleshooting

### Error: "Supabase credentials not configured"
→ ตรวจสอบว่าใส่ SUPABASE_SERVICE_ROLE_KEY ถูกต้อง

### Error: "Database error"
→ ตรวจสอบว่า Policy ถูกสร้างแล้ว และ service_role มีสิทธิ์

### Error: "Network error"
→ ตรวจสอบว่า Supabase URL ถูกต้อง และ internet connection ทำงาน

