# คำแนะนำการแก้ไข Performance Issues

## ✅ สิ่งที่แก้ไขแล้วในโค้ด

1. **เพิ่ม preconnect** สำหรับ Google Fonts และ Unsplash เพื่อลด latency
2. **เพิ่ม fetchpriority="high"** สำหรับ LCP image (รูปแรก)
3. **เพิ่ม loading="lazy"** สำหรับรูปที่สอง
4. **ปรับ URL Unsplash** ให้ใช้ขนาดที่เหมาะสม (800x600 แทน 1200x800) และ auto format

## 🔧 สิ่งที่ต้องทำเพิ่มเติม (นอกโค้ด)

### 1. Resize รูปโลโก้ NSolarRedBlack.png
**ปัญหา:** รูปภาพ 5400x1500 pixels แต่แสดงแค่ 94x26 pixels (ใหญ่เกินไป 611 KB)

**วิธีแก้:**
- เปิดไฟล์ `company1/assets/images/NSolarRedBlack.png` ในโปรแกรมแก้ไขรูปภาพ
- Resize เป็น 200x56 pixels (หรือ 2x สำหรับ retina = 400x112)
- Export เป็น PNG หรือ WebP
- ไฟล์ใหม่ควรจะเหลือประมาณ 5-10 KB แทน 611 KB

### 2. Minify CSS และ JavaScript

**วิธีแก้:**
- ใช้เครื่องมือ online เช่น:
  - CSS: https://www.minifier.org/ หรือ https://cssminifier.com/
  - JS: https://www.minifier.org/ หรือ https://javascript-minifier.com/
- หรือใช้ command line tools:
  ```bash
  # Install terser for JS
  npm install -g terser
  terser script.js -o script.min.js
  
  # Install cssnano for CSS
  npm install -g cssnano-cli
  cssnano styles.css styles.min.css
  ```
- แทนที่ไฟล์เดิมด้วยไฟล์ที่ minify แล้ว

### 3. ลด Unused CSS

**วิธีแก้:**
- ใช้เครื่องมือ PurgeCSS: https://purgecss.com/
- หรือใช้ browser DevTools Coverage tab เพื่อดู CSS ที่ไม่ได้ใช้
- ลบ CSS rules ที่ไม่ได้ใช้ในหน้า index.html

### 4. ตรวจสอบ Cache Headers

ไฟล์ `.htaccess` มี cache headers อยู่แล้ว แต่ตรวจสอบว่า:
- Apache mod_expires และ mod_headers เปิดใช้งานอยู่
- ไฟล์ static assets (CSS, JS, images) มี cache headers ถูกต้อง

### 5. ใช้ WebP Format สำหรับรูปภาพ

**วิธีแก้:**
- Convert รูปโลโก้เป็น WebP format
- ใช้ `<picture>` element เพื่อ fallback:
  ```html
  <picture>
    <source srcset="logo.webp" type="image/webp">
    <img src="logo.png" alt="Logo">
  </picture>
  ```

## 📊 ผลลัพธ์ที่คาดหวัง

หลังจากแก้ไขทั้งหมด:
- **LCP:** ควรลดลงจาก 6.2s เป็น < 2.5s
- **FCP:** ควรลดลงจาก 1.8s เป็น < 1.5s
- **Performance Score:** ควรเพิ่มขึ้นเป็น 90-100
- **Network Payload:** ลดลงจาก 17,213 KB เป็น < 1,000 KB

## 🚀 Quick Wins (ทำได้ทันที)

1. ✅ เพิ่ม preconnect (ทำแล้ว)
2. ✅ ปรับรูปภาพ Unsplash (ทำแล้ว)
3. ⏳ Resize โลโก้ NSolarRedBlack.png (ต้องทำเอง)
4. ⏳ Minify CSS/JS (ต้องทำเอง)

