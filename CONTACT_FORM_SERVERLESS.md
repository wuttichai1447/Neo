# Serverless Contact Form Blueprint

> แนวทางออกแบบ “ฟอร์มติดต่อ” มาตรฐานสูง + คุมได้เต็มที่ + ประหยัดงบ (ใช้ Vercel Functions + Supabase Free Tier)

---

## 1. ภาพรวมสถาปัตยกรรม

```
Browser (HTTPS)
  → Vercel Edge (Static Assets)
  → Serverless Function: /api/contact (Vercel)
       - Validate request
       - ตรวจสอบ reCAPTCHA
       - บันทึกลง Supabase (Postgres + RLS)
       - ส่งอีเมลแจ้งทีมงานผ่าน Email API (SendGrid/Resend)
       - ตอบ JSON {success:true}
  → Supabase DB (ฟรี 200MB / 500k req)
```

- **Frontend**: ฟอร์มใน `company1/index.html` / `company2/index.html` ส่ง `POST` ไปยัง `/api/contact`
- **Backend**: Vercel Serverless Function (Node.js / TypeScript)
- **Database**: Supabase (Postgres + Row-Level Security)
- **Mail Notification**: SendGrid/Resend (มี free tier)

---

## 2. โครงสร้างข้อมูล (Supabase)

```sql
create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  project_type text,
  message text,
  user_agent text,
  ip_address inet,
  created_at timestamptz default now()
);

-- Row-Level Security (ให้เฉพาะ service role เขียน/อ่าน)
alter table public.contacts enable row level security;

create policy "allow_service_role_only"
  on public.contacts for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
```

> หมายเหตุ: ใช้ Service Role Key ใน Vercel Function เท่านั้น (อย่าใส่ใน client)

---

## 3. API Endpoint (Vercel)

### ตัวอย่างไฟล์: `api/contact.ts`

```
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  // 1) ตรวจ CSRF token (ถ้าใช้ Double Submit Cookie หรือ SameSite Form)
  // 2) ตรวจ reCAPTCHA token (POST https://www.google.com/recaptcha/api/siteverify)

  const { firstName, lastName, email, phone, projectType, message } = req.body;

  // 3) Validate server-side
  //    - เช็ก format email, ความยาวข้อความ, whitelist projectType

  const { error } = await supabase.from('contacts').insert({
    first_name: firstName.trim(),
    last_name: lastName.trim(),
    email: email.toLowerCase(),
    phone,
    project_type: projectType,
    message,
    user_agent: req.headers['user-agent'] || '',
    ip_address: req.headers['x-forwarded-for'] || req.socket.remoteAddress
  });

  if (error) return res.status(500).json({ error: 'DB Error', detail: error.message });

  // 4) Trigger email notification (SendGrid / Resend)

  return res.status(200).json({ success: true });
}
```

---

## 4. Frontend Integration

### HTML Form

```html
<form id="contactForm">
  <!-- inputs -->
  <button type="submit">ส่งข้อความ</button>
</form>
```

### JavaScript

```js
const form = document.getElementById('contactForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  // reCAPTCHA v3 token
  const recaptchaToken = await grecaptcha.execute('SITE_KEY', { action: 'contact_form' });

  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, recaptchaToken })
  });

  const result = await response.json();
  if (result.success) {
    showToast('ส่งข้อความสำเร็จ');
    form.reset();
  } else {
    showToast('เกิดข้อผิดพลาด โปรดลองอีกครั้ง');
  }
});
```

---

## 5. ความปลอดภัย & Compliance

| หัวข้อ | แนวทาง |
|--------|--------|
| HTTPS | ใช้ Vercel + Custom Domain (ฟรี TLS) |
| CSRF | ใช้ SameSite Cookie / Double Submit / CSRF token ถ้าส่งจากหน้าภายนอก |
| reCAPTCHA / Bot | ใช้ reCAPTCHA v3 + honeypot hidden field + min submit time |
| Validation | ทั้ง client + server, จำกัดความยาว field, whitelist project type |
| Logging | บันทึก IP/User-Agent (เพื่อ Security Audit) |
| PDPA/GDPR | แจ้ง Privacy Policy, ใส่ consent checkbox ถ้ามีการตลาด |
| Rate Limit | เพิ่ม middleware ตรวจ IP (เช่น Upstash Redis, Supabase Edge Function) |

---

## 6. ค่าใช้จ่าย

| บริการ | Free Tier | หมายเหตุ |
|--------|-----------|----------|
| Vercel | 100 GB bandwidth / 1,000 ชม. execution | เพียงพอสำหรับเว็บ SMB |
| Supabase | 200MB DB / 500MB Storage / 500k req | รองรับหลายแสน submission |
| SendGrid / Resend | 100 email/วัน (SendGrid) | เลือกบริการที่รองรับฟรี |
| reCAPTCHA | ฟรี | |

> เมื่อใกล้เต็ม ค่อยอัปเกรด plan (คิดตามการใช้งานจริง)

---

## 7. Checklist ก่อนขึ้น Production

- [ ] ตั้งค่า `.env` ใน Vercel (SUPABASE_URL, SERVICE_ROLE_KEY, EMAIL_API_KEY, RECAPTCHA_SECRET)
- [ ] เปิด Row-Level Security + Policy
- [ ] ทดสอบ CSRF + reCAPTCHA + rate limit
- [ ] เขียน privacy policy อธิบายการเก็บข้อมูล
- [ ] ตั้ง alert/logging (Supabase Log, Vercel Log, Slack notification)
- [ ] ทำ smoke test (ส่งฟอร์ม, ตรวจ DB, ตรวจอีเมล)

---

## 8. แหล่งเรียนรู้เพิ่มเติม

- Vercel Functions Docs: https://vercel.com/docs/functions
- Supabase Docs: https://supabase.com/docs
- Google reCAPTCHA v3: https://developers.google.com/recaptcha/docs/v3
- Resend Email API: https://resend.com/docs

---

> หากต้องการให้ช่วยเซ็ตอัปตาม blueprint นี้ (สร้าง Supabase schema, เขียน API, เชื่อม JS) บอกได้เลยครับ พร้อมช่วย deploy/test ให้เสร็จ ✅

