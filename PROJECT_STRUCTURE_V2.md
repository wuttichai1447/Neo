# โครงสร้างโปรเจคใหม่ - รองรับ 2 บริษัท

## โครงสร้างไฟล์ที่ปรับใหม่

```
Neo/
│
├── index.html                    # หน้าแรก - แสดงการ์ด 2 บริษัท (ไม่มีเมนู)
├── styles.css                    # CSS หลัก (ใช้ร่วมกัน)
├── script.js                     # JavaScript หลัก (ใช้ร่วมกัน)
│
├── company1/                    # โฟลเดอร์บริษัทที่ 1
│   ├── index.html               # หน้าเว็บของบริษัทที่ 1
│   ├── styles.css               # CSS เฉพาะของบริษัทที่ 1 (ถ้าต้องการ)
│   ├── script.js                # JS เฉพาะของบริษัทที่ 1 (ถ้าต้องการ)
│   └── assets/                  # ไฟล์สื่อของบริษัทที่ 1
│       ├── images/
│       │   ├── logo.png
│       │   ├── hero-bg.jpg
│       │   └── ...
│       └── videos/
│           ├── hero-video.mp4
│           └── ...
│
├── company2/                    # โฟลเดอร์บริษัทที่ 2
│   ├── index.html               # หน้าเว็บของบริษัทที่ 2
│   ├── styles.css               # CSS เฉพาะของบริษัทที่ 2 (ถ้าต้องการ)
│   ├── script.js                # JS เฉพาะของบริษัทที่ 2 (ถ้าต้องการ)
│   └── assets/                  # ไฟล์สื่อของบริษัทที่ 2
│       ├── images/
│       │   ├── logo.png
│       │   ├── hero-bg.jpg
│       │   └── ...
│       └── videos/
│           ├── hero-video.mp4
│           └── ...
│
└── shared/                      # ไฟล์ที่ใช้ร่วมกัน (ถ้าต้องการ)
    ├── images/
    └── videos/
```

## คำอธิบายโครงสร้าง

### 1. หน้าแรก (index.html)
- **หน้าที่**: แสดงการ์ด 2 บริษัท
- **ไม่มีเมนู**: ไม่มี Navigation Bar
- **การ์ดแต่ละบริษัทแสดง**:
  - Logo
  - ชื่อบริษัท
  - คำอธิบายสั้นๆ
  - รูปภาพ/วิดีโอพื้นหลัง
  - ปุ่ม "เข้าสู่เว็บไซต์" → ลิงก์ไปยัง `company1/index.html` หรือ `company2/index.html`

### 2. โฟลเดอร์ company1/ และ company2/
- **แต่ละบริษัทมีโฟลเดอร์แยกกัน**
- **index.html**: หน้าเว็บเต็มรูปแบบของบริษัท (เหมือนเดิม แต่ปรับเนื้อหา)
- **assets/**: ไฟล์สื่อเฉพาะของแต่ละบริษัท
- **styles.css, script.js**: ถ้าต้องการสไตล์/ฟังก์ชันเฉพาะ สามารถแยกได้

### 3. ไฟล์ที่ใช้ร่วมกัน
- **styles.css** (root): CSS สำหรับหน้าแรกและส่วนที่ใช้ร่วมกัน
- **script.js** (root): JavaScript สำหรับหน้าแรก

## ตัวอย่างการใช้งาน

### หน้าแรก (index.html)
```html
<!DOCTYPE html>
<html lang="th">
<head>
    <title>เลือกบริษัท</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="companies-container">
        <div class="company-card">
            <img src="company1/assets/images/logo.png">
            <h2>บริษัทที่ 1</h2>
            <p>คำอธิบาย...</p>
            <a href="company1/index.html">เข้าสู่เว็บไซต์</a>
        </div>
        
        <div class="company-card">
            <img src="company2/assets/images/logo.png">
            <h2>บริษัทที่ 2</h2>
            <p>คำอธิบาย...</p>
            <a href="company2/index.html">เข้าสู่เว็บไซต์</a>
        </div>
    </div>
</body>
</html>
```

### หน้าเว็บบริษัท (company1/index.html)
```html
<!DOCTYPE html>
<html lang="th">
<head>
    <title>บริษัทที่ 1 - Solar Energy</title>
    <link rel="stylesheet" href="../../styles.css">
    <link rel="stylesheet" href="styles.css"> <!-- CSS เฉพาะถ้าต้องการ -->
</head>
<body>
    <!-- Navigation -->
    <!-- Hero Section -->
    <!-- ... เนื้อหาทั้งหมดเหมือนเดิม ... -->
    <script src="../../script.js"></script>
    <script src="script.js"></script> <!-- JS เฉพาะถ้าต้องการ -->
</body>
</html>
```

## ข้อดีของโครงสร้างนี้

1. **แยกบริษัทชัดเจน**: แต่ละบริษัทมีโฟลเดอร์ของตัวเอง
2. **ง่ายต่อการจัดการ**: แก้ไขบริษัทหนึ่งไม่กระทบอีกบริษัท
3. **แชร์ทรัพยากร**: CSS/JS หลักใช้ร่วมกันได้
4. **ขยายได้ง่าย**: เพิ่มบริษัทที่ 3, 4... เพียงเพิ่มโฟลเดอร์ใหม่
5. **SEO ดี**: แต่ละบริษัทมี URL แยกกัน

## Path Reference

### จากหน้าแรก (index.html)
- ไปยังบริษัทที่ 1: `company1/index.html`
- ไปยังบริษัทที่ 2: `company2/index.html`
- รูปภาพบริษัทที่ 1: `company1/assets/images/logo.png`

### จากหน้าเว็บบริษัท (company1/index.html)
- CSS หลัก: `../../styles.css` (ขึ้น 2 ระดับ)
- JS หลัก: `../../script.js`
- รูปภาพของตัวเอง: `assets/images/logo.png` (relative path)

## ขั้นตอนการปรับโครงสร้าง

1. **สร้างโฟลเดอร์ใหม่**: `company1/` และ `company2/`
2. **ย้ายไฟล์เดิม**: ย้าย `index.html` ไปเป็น `company1/index.html`
3. **สร้างหน้าแรกใหม่**: สร้าง `index.html` ใหม่ที่แสดงการ์ด 2 บริษัท
4. **ปรับ Path**: แก้ไข path ของ CSS, JS, และ assets ในไฟล์ที่ย้าย
5. **คัดลอกและปรับ**: คัดลอก `company1/` เป็น `company2/` แล้วปรับเนื้อหา

