# Performance Optimization Summary

## ปัญหาที่พบ (Lighthouse Score: 76)
- **LCP**: 6.7s (ช้ามาก) 🔴
- **TBT**: 60ms (ดีแล้ว) ✅
- **Network Payload**: 17.2 MB (ใหญ่มาก) 🔴
- **Main-thread work**: 3.3s (สูง) 🔴

## การแก้ไขที่ทำแล้ว

### 1. ✅ ปรับปรุง LCP (Largest Contentful Paint)
**ปัญหา**: Video ขนาด 13.3 MB ใช้ `preload="auto"` ทำให้โหลดช้า

**แก้ไข**:
- เปลี่ยน video `preload` จาก `"auto"` → `"none"` 
- เพิ่ม `poster` image สำหรับ video
- Preload poster image ด้วย `fetchpriority="high"`
- Video จะโหลดแบบ lazy หลัง page load เสร็จ (ใน script.js)
- ลบ `fetchpriority="high"` จาก logo image (ไม่ใช่ LCP element)

**ผลลัพธ์ที่คาดหวัง**: LCP ควรลดลงจาก 6.7s → ~1.5-2s เพราะ poster image จะแสดงทันที

### 2. ✅ ลด TBT (Total Blocking Time)
**แก้ไข**:
- Defer QR code loading ด้วย `setTimeout` + `DOMContentLoaded`
- Optimize video initialization ด้วย `requestIdleCallback`
- ใช้ `{ once: true }` สำหรับ event listeners

**ผลลัพธ์**: TBT ลดลงจาก 660ms → 60ms แล้ว ✅

### 3. ✅ เพิ่ม Compression Headers
**แก้ไข**:
- เพิ่ม `Header append Vary Accept-Encoding` ใน `.htaccess`
- Force compression สำหรับ HTML files

**หมายเหตุ**: หาก Lighthouse ยังบอกว่า "No compression applied" อาจเป็นเพราะ:
- XAMPP ไม่ได้เปิด `mod_deflate` หรือ `mod_headers`
- ต้องเปิด modules เหล่านี้ใน `httpd.conf`:
  ```apache
  LoadModule deflate_module modules/mod_deflate.so
  LoadModule headers_module modules/mod_headers.so
  ```

### 4. ✅ Optimize Resource Loading
- Preload poster image สำหรับ LCP
- Defer non-critical JavaScript
- Lazy load video หลัง page load

## ปัญหาที่ยังเหลือ (ต้องแก้ด้วยตนเอง)

### 1. 🔴 รูปภาพ NSolarRedBlack.png ใหญ่เกินไป (611 KB)
**ปัญหา**: รูป 5400x1500px แต่แสดงแค่ 94x26px

**วิธีแก้**:
1. สร้าง responsive images:
   - `NSolarRedBlack-150x42.png` (1x, ~5-10 KB)
   - `NSolarRedBlack-300x84.png` (2x, ~15-25 KB)
   - `NSolarRedBlack-600x168.png` (3x, ~40-60 KB)
2. ใช้ `<picture>` element:
   ```html
   <picture>
     <source media="(max-width: 600px)" srcset="NSolarRedBlack-150x42.webp">
     <source media="(max-width: 1200px)" srcset="NSolarRedBlack-300x84.webp">
     <img src="NSolarRedBlack-600x168.webp" alt="Logo">
   </picture>
   ```
3. หรือใช้ WebP format เพื่อลดขนาด 60-80%

### 2. 🔴 Video ขนาดใหญ่ (13.3 MB)
**ปัญหา**: Video ใหญ่เกินไป ทำให้โหลดช้า

**วิธีแก้**:
1. Optimize video:
   - ลด resolution: 1920x1080 → 1280x720
   - ลด bitrate: ~2-5 Mbps
   - ลด frame rate: 30fps → 24fps
   - ใช้ H.264 codec
   - ระยะเวลา: ตัดให้เหลือ 10-15 วินาที (loop)
2. สร้าง multiple versions:
   - `video-720p.mp4` (~2-3 MB) สำหรับ mobile
   - `video-1080p.mp4` (~5-7 MB) สำหรับ desktop
3. ใช้ `<source>` elements ตาม screen size

### 3. 🔴 Unsplash Images ใหญ่เกินไป
**ปัญหา**: Images ใหญ่เกินขนาดที่แสดง

**วิธีแก้**:
- ใช้ responsive image URLs:
  ```html
  <!-- Mobile -->
  <img src="...?w=800&h=600&fit=crop&auto=format&q=75" 
       srcset="...?w=400&h=300&fit=crop&auto=format&q=75 400w,
               ...?w=800&h=600&fit=crop&auto=format&q=75 800w"
       sizes="(max-width: 768px) 100vw, 800px">
  
  <!-- Desktop -->
  <img src="...?w=1920&h=1080&fit=crop&auto=format&q=80"
       srcset="...?w=960&h=540&fit=crop&auto=format&q=80 960w,
               ...?w=1920&h=1080&fit=crop&auto=format&q=80 1920w"
       sizes="100vw">
  ```

### 4. 🔴 Main-thread Work สูง (3.3s)
**ปัญหา**: JavaScript parsing และ execution ใช้เวลานาน

**วิธีแก้**:
1. Minify JavaScript files:
   - ใช้ tool เช่น: `terser`, `uglifyjs`
   - หรือใช้ build tool: `webpack`, `vite`
2. Code splitting:
   - แยก critical JS และ non-critical JS
   - Lazy load non-critical features
3. ลด JavaScript size:
   - ลบ unused code
   - ใช้ tree-shaking

### 5. 🔴 Unused CSS (19 KB)
**วิธีแก้**:
- ใช้ PurgeCSS เพื่อลบ CSS ที่ไม่ได้ใช้
- หรือใช้ build tool ที่มี CSS optimization

### 6. 🔴 No Compression Applied
**ตรวจสอบ**:
1. เปิด `httpd.conf` ใน XAMPP
2. ตรวจสอบว่า modules เหล่านี้ถูก uncomment:
   ```apache
   LoadModule deflate_module modules/mod_deflate.so
   LoadModule headers_module modules/mod_headers.so
   ```
3. Restart Apache

## ผลลัพธ์ที่คาดหวังหลังแก้ไขทั้งหมด

### Core Web Vitals:
- **LCP**: 6.7s → **~1.5-2s** (ดีมาก) 🟢
- **FCP**: 1.7s → **~0.8-1s** 🟢
- **TBT**: 60ms → **<50ms** (ดีเยี่ยม) 🟢
- **CLS**: 0 → **0** (ดีเยี่ยม) 🟢

### Performance Score:
- **76** → **85-95** (ดีมาก) 🟢

### Network Payload:
- **17.2 MB** → **~3-5 MB** (ลดลง 70-80%) 🟢

## ขั้นตอนต่อไป

1. ✅ ปรับ video loading (ทำเสร็จแล้ว)
2. ⏳ Optimize NSolarRedBlack.png (ต้องทำเอง)
3. ⏳ Optimize video file (ต้องทำเอง)
4. ⏳ เปิด compression modules ใน XAMPP (ต้องทำเอง)
5. ⏳ Minify CSS/JS (แนะนำ)

## หมายเหตุ
- การ optimize รูปภาพและ video ต้องใช้ tools ภายนอก
- การเปิด compression modules ต้องแก้ไข server configuration
- แนะนำให้ทำทีละขั้นตอนและ test ทุกครั้ง




