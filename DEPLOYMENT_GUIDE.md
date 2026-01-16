# คู่มือการ Deploy โปรเจค Neo ไปยัง Vercel

## ปัญหาที่พบ
โปรเจคยังไม่ใช่ Git Repository จึงไม่สามารถอัพโหลด/อัพเดทได้

## วิธีแก้ไข

### ขั้นตอนที่ 1: Initialize Git Repository

เปิด Terminal/PowerShell ในโฟลเดอร์โปรเจค (`c:\xampp\htdocs\Neo`) แล้วรันคำสั่ง:

```bash
# Initialize git repository
git init

# เพิ่มไฟล์ทั้งหมด
git add .

# Commit ครั้งแรก
git commit -m "Initial commit"
```

### ขั้นตอนที่ 2: เชื่อมต่อกับ GitHub/GitLab (แนะนำ)

1. สร้าง repository ใหม่บน GitHub/GitLab
2. เชื่อมต่อโปรเจค:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

### ขั้นตอนที่ 3: Deploy ไปยัง Vercel

#### วิธีที่ 1: ผ่าน Vercel Dashboard (แนะนำ)
1. ไปที่ https://vercel.com
2. คลิก "Add New Project"
3. เลือก Git Repository ที่คุณเพิ่งสร้าง
4. Vercel จะ detect การตั้งค่าอัตโนมัติ
5. คลิก "Deploy"

#### วิธีที่ 2: ผ่าน Vercel CLI

```bash
# ติดตั้ง Vercel CLI (ถ้ายังไม่ได้ติดตั้ง)
npm install -g vercel

# Login เข้า Vercel
vercel login

# Deploy โปรเจค
vercel

# หรือ Deploy ไป production
vercel --prod
```

## หมายเหตุสำคัญ

1. **Environment Variables**: ต้องตั้งค่าใน Vercel Dashboard → Project Settings → Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

2. **สำหรับ PHP Files**: Vercel รองรับ PHP ผ่าน Serverless Functions แต่ต้องตรวจสอบว่าไฟล์ PHP ของคุณอยู่ใน `/api` directory

3. **Build Settings**: Vercel จะ detect อัตโนมัติจาก `package.json` แต่ถ้าต้องการ customize สามารถสร้าง `vercel.json`

## ทดสอบการ Deploy

หลังจาก Deploy เสร็จแล้ว:
- ทดสอบที่ URL ที่ Vercel ให้มา
- ตรวจสอบ Contact Form ทำงานถูกต้อง
- ตรวจสอบ Environment Variables ตั้งค่าถูกต้อง
