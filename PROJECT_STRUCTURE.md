# โครงสร้างโปรเจค

โครงสร้างโฟลเดอร์และไฟล์ของโปรเจค Solar Energy Website

```
Neo/
│
├── index.html              # ไฟล์ HTML หลัก
├── styles.css              # ไฟล์ CSS หลัก
├── script.js              # ไฟล์ JavaScript หลัก
│
├── assets/                 # โฟลเดอร์สำหรับไฟล์สื่อ
│   ├── videos/            # โฟลเดอร์สำหรับวิดีโอ
│   │   ├── hero-video.mp4 # วิดีโอพื้นหลังหลัก (ตัวอย่าง)
│   │   └── README.md      # คำแนะนำการใช้งาน
│   │
│   └── images/            # โฟลเดอร์สำหรับรูปภาพ
│       ├── hero-fallback.jpg # รูปภาพ fallback (ตัวอย่าง)
│       └── README.md      # คำแนะนำการใช้งาน
│
└── PROJECT_STRUCTURE.md    # ไฟล์นี้อธิบายโครงสร้างโปรเจค
```

## คำอธิบาย

### ไฟล์หลัก
- **index.html** - ไฟล์ HTML หลักของเว็บไซต์
- **styles.css** - ไฟล์ CSS สำหรับ styling ทั้งหมด
- **script.js** - ไฟล์ JavaScript สำหรับฟังก์ชันการทำงาน

### โฟลเดอร์ assets/
โฟลเดอร์สำหรับเก็บไฟล์สื่อทั้งหมด

#### assets/videos/
- เก็บไฟล์วิดีโอที่ใช้ในเว็บไซต์
- รองรับไฟล์: `.mp4`, `.webm`, `.ogg`
- **วิธีใช้งาน**: นำไฟล์วิดีโอมาวางในโฟลเดอร์นี้ แล้วอัปเดต path ใน `index.html`
  ```html
  <source src="assets/videos/your-video.mp4" type="video/mp4">
  ```

#### assets/images/
- เก็บไฟล์รูปภาพที่ใช้ในเว็บไซต์
- รองรับไฟล์: `.jpg`, `.png`, `.webp`, `.gif`
- **วิธีใช้งาน**: นำไฟล์รูปภาพมาวางในโฟลเดอร์นี้ แล้วอัปเดต path ใน `index.html`
  ```html
  <img src="assets/images/your-image.jpg" alt="Description">
  ```

## ตัวอย่างการใช้งาน

### เพิ่มวิดีโอใหม่
1. นำไฟล์วิดีโอ (เช่น `solar-panels.mp4`) ไปวางใน `assets/videos/`
2. แก้ไข `index.html`:
   ```html
   <source src="assets/videos/solar-panels.mp4" type="video/mp4">
   ```

### เพิ่มรูปภาพใหม่
1. นำไฟล์รูปภาพ (เช่น `logo.png`) ไปวางใน `assets/images/`
2. แก้ไข `index.html`:
   ```html
   <img src="assets/images/logo.png" alt="Logo">
   ```

## ข้อแนะนำ

### วิดีโอ
- ใช้ความละเอียด 1920x1080 (Full HD) หรือ 1280x720 (HD)
- บีบอัดวิดีโอเพื่อลดขนาดไฟล์
- ใช้ format MP4 สำหรับความเข้ากันได้ที่ดีที่สุด

### รูปภาพ
- ใช้ความละเอียดที่เหมาะสมกับจุดประสงค์
- บีบอัดรูปภาพก่อนใช้งาน
- ใช้ format WebP สำหรับประสิทธิภาพที่ดีที่สุด

## Path Reference

เมื่ออ้างอิงไฟล์ในโฟลเดอร์ assets:

- จาก `index.html` → `assets/videos/video.mp4`
- จาก `index.html` → `assets/images/image.jpg`

**หมายเหตุ**: Path เป็น relative path จากไฟล์ HTML หลัก



