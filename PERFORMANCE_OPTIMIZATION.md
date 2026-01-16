# Performance Optimization Guide

## ปัญหาที่พบและวิธีแก้ไข

### ✅ ที่แก้ไขแล้ว:

1. **Render Blocking Requests**
   - แก้ไข Google Fonts ให้ load แบบ async
   - Cookie consent CSS ใช้ media="print" onload trick

2. **LCP Optimization**
   - เพิ่ม `fetchpriority="high"` สำหรับ video element
   - เพิ่ม width/height attributes

3. **Cache Headers**
   - สร้าง `.htaccess` file สำหรับ:
     - Browser caching (1 year สำหรับ static assets)
     - Compression (gzip/deflate)
     - Cache-Control headers

4. **Image Optimization**
   - เพิ่ม loading="lazy" สำหรับ non-critical images
   - เพิ่ม width/height attributes
   - เพิ่ม decoding="async"

5. **Mobile Performance Optimization** ⭐ (ใหม่)
   - ปิดการโหลดวิดีโอบนมือถือ (ประหยัด ~14MB)
   - ใช้รูปภาพแทนวิดีโอบนมือถือ (800x600px, optimized)
   - เพิ่ม inline script เพื่อ disable video loading ทันที
   - เพิ่ม CSS media queries สำหรับ mobile
   - Preload mobile hero image สำหรับ LCP ที่เร็วกว่า
   - ปรับ video preload="none" สำหรับ mobile

### ⚠️ ยังต้องแก้ไข:

1. **รูป NSolarRedBlack.png ใหญ่เกินไป**
   - ปัจจุบัน: 5400x1500px (611 KiB)
   - แสดงจริง: 94x26px - 150x42px
   - **วิธีแก้**: 
     ```bash
     # ใช้ ImageMagick หรือ online tool
     # สร้างหลายขนาดสำหรับ responsive images:
     # - NSolarRedBlack-150x42.png (สำหรับ mobile)
     # - NSolarRedBlack-300x84.png (สำหรับ tablet)
     # - NSolarRedBlack-600x168.png (สำหรับ desktop)
     
     # หรือใช้ <picture> element:
     <picture>
       <source media="(max-width: 480px)" srcset="NSolarRedBlack-150x42.webp">
       <source media="(max-width: 768px)" srcset="NSolarRedBlack-300x84.webp">
       <img src="NSolarRedBlack-600x168.webp" alt="Logo">
     </picture>
     ```

2. **Cache Headers**
   - ไฟล์ `.htaccess` ถูกสร้างแล้ว
   - **ตรวจสอบ**: ให้แน่ใจว่า Apache มี mod_expires, mod_headers, และ mod_deflate enabled

3. **Minify CSS/JS** (Optional)
   - ปัจจุบัน: CSS 36 KiB, JS 34 KiB
   - ใช้ build tool เช่น webpack, rollup, หรือ online minifier

4. **Reduce Video Size**
   - วิดีโอ 14,146 KiB ใหญ่เกินไป
   - **แนะนำ**: 
     - Compress video ด้วย ffmpeg
     - ใช้ lower bitrate
     - ลด resolution ถ้าไม่จำเป็น

## การตั้งค่า Apache (XAMPP)

ตรวจสอบว่าโมดูลเหล่านี้เปิดอยู่:

```apache
# ในไฟล์ httpd.conf หรือ php.ini
LoadModule expires_module modules/mod_expires.so
LoadModule headers_module modules/mod_headers.so
LoadModule deflate_module modules/mod_deflate.so
```

## การทดสอบ Performance

1. ใช้ Google Lighthouse (Chrome DevTools)
2. ตรวจสอบ Network tab เพื่อดู cache headers
3. ใช้ PageSpeed Insights
4. ตรวจสอบว่า compression ทำงาน: https://www.giftofspeed.com/gzip-test/

## ผลลัพธ์ที่คาดหวัง

หลังจากแก้ไขทั้งหมด:
- ✅ Performance Score: 90+
- ✅ FCP: < 1.5s
- ✅ LCP: < 2.5s
- ✅ CLS: < 0.1

