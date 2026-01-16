# 📚 รายละเอียด On-Page SEO - อธิบายครบถ้วน

## 🎯 On-Page SEO คืออะไร?

On-Page SEO คือการปรับแต่งองค์ประกอบภายในหน้าเว็บเพื่อให้ Search Engine (Google, Bing) เข้าใจเนื้อหาและจัดอันดับได้ดีขึ้น

---

## 1. `<title>` Element

### 📖 คืออะไร?
- **Title tag** คือข้อความที่แสดงในแท็บเบราว์เซอร์และผลการค้นหา
- เป็นปัจจัยสำคัญในการจัดอันดับ SEO

### ✅ ตัวอย่างจากโค้ด:
```html
<title>Choose Company - Solar & Software Solutions (EN)</title>
```

### 📋 หลักการเขียน Title ที่ดี:
1. **ความยาว:** 50-60 ตัวอักษร (แสดงผลเต็มใน SERP)
2. **มี Keyword:** ใส่คำสำคัญที่ผู้ใช้ค้นหา
3. **เฉพาะเจาะจง:** บอกชัดเจนว่าหน้านี้เกี่ยวกับอะไร
4. **ไม่ซ้ำกัน:** แต่ละหน้าต้องมี title ต่างกัน
5. **อ่านง่าย:** เขียนให้มนุษย์อ่านเข้าใจ

### ❌ ตัวอย่างที่ไม่ดี:
```html
<title>Home</title>  <!-- สั้นเกินไป, ไม่มี keyword -->
<title>Company | Company | Company</title>  <!-- ซ้ำ keyword -->
```

### ✅ ตัวอย่างที่ดี:
```html
<title>Choose Company - Solar & Software Solutions (EN)</title>
<title>Neo Advance Technology - Clean Energy for the Future</title>
```

---

## 2. Meta Description

### 📖 คืออะไร?
- **Meta description** คือข้อความอธิบายสั้นๆ ที่แสดงใต้ title ในผลการค้นหา
- ไม่กระทบการจัดอันดับโดยตรง แต่ช่วยเพิ่ม CTR (Click-Through Rate)

### ✅ ตัวอย่างจากโค้ด:
```html
<meta name="description" content="Compare Neo Solar Energy and NTECH Studio to find the right solar energy and software solution tailored for Southeast Asian businesses.">
```

### 📋 หลักการเขียน Meta Description ที่ดี:
1. **ความยาว:** 150-160 ตัวอักษร (แสดงผลเต็มใน SERP)
2. **ดึงดูด:** เขียนให้อยากคลิก
3. **มี Keyword:** ใส่คำสำคัญที่เกี่ยวข้อง
4. **สรุปเนื้อหา:** บอกชัดเจนว่าหน้านี้มีอะไร
5. **Call-to-Action:** อาจมีคำแนะนำให้ทำอะไรต่อ

### ❌ ตัวอย่างที่ไม่ดี:
```html
<meta name="description" content="Welcome to our website">  <!-- สั้นเกินไป, ไม่มีข้อมูล -->
```

### ✅ ตัวอย่างที่ดี:
```html
<meta name="description" content="Compare Neo Solar Energy and NTECH Studio to find the right solar energy and software solution tailored for Southeast Asian businesses.">
```

---

## 3. Valid `hreflang` Links

### 📖 คืออะไร?
- **Hreflang** บอก Search Engine ว่าหน้านี้มีเวอร์ชันภาษาอะไรบ้าง
- ช่วยให้ Google แสดงผลเวอร์ชันที่ถูกต้องตามภาษาของผู้ใช้

### ✅ ตัวอย่างจากโค้ด:
```html
<link rel="alternate" href="https://localhost:81/Neo/th/index.html" hreflang="th">
<link rel="alternate" href="https://localhost:81/Neo/en/index.html" hreflang="en">
<link rel="alternate" href="https://localhost:81/Neo/index.html" hreflang="x-default">
```

### 📋 หลักการใช้งาน Hreflang:
1. **ใช้ Absolute URL:** ต้องใช้ URL เต็ม (https://...)
2. **Self-reference:** ต้องมีลิงก์กลับมาหน้าตัวเอง
3. **x-default:** ระบุหน้าเริ่มต้นสำหรับผู้ใช้ที่ไม่ได้ระบุภาษา
4. **ต้องมีทุกหน้า:** ทุกเวอร์ชันภาษาต้องมีลิงก์ไปหาทุกเวอร์ชัน

### 🔍 ตัวอย่างโครงสร้าง:
```
index.html (EN - default)
├── hreflang="en" → /Neo/en/index.html
├── hreflang="th" → /Neo/th/index.html
└── hreflang="x-default" → /Neo/index.html

th/index.html (TH)
├── hreflang="en" → /Neo/en/index.html
├── hreflang="th" → /Neo/th/index.html
└── hreflang="x-default" → /Neo/index.html
```

### ❌ ตัวอย่างที่ไม่ดี:
```html
<link rel="alternate" href="/th/index.html" hreflang="th">  <!-- ใช้ relative URL -->
<link rel="alternate" href="th/index.html" hreflang="th">  <!-- ไม่มี self-reference -->
```

### ✅ ตัวอย่างที่ดี:
```html
<!-- ใน index.html -->
<link rel="alternate" href="https://localhost:81/Neo/index.html" hreflang="x-default">
<link rel="alternate" href="https://localhost:81/Neo/en/index.html" hreflang="en">
<link rel="alternate" href="https://localhost:81/Neo/th/index.html" hreflang="th">
```

---

## 4. Valid `rel=canonical` Link

### 📖 คืออะไร?
- **Canonical URL** บอก Search Engine ว่า URL ไหนเป็นเวอร์ชันหลัก
- ป้องกันปัญหา Duplicate Content (เนื้อหาซ้ำ)

### ✅ ตัวอย่างจากโค้ด:
```html
<link rel="canonical" href="https://localhost:81/Neo/index.html">
```

### 📋 หลักการใช้งาน Canonical:
1. **ใช้ Absolute URL:** ต้องใช้ URL เต็ม
2. **Self-reference:** ต้องชี้ไปที่ตัวเอง
3. **มีแค่ 1 ตัว:** แต่ละหน้าควรมี canonical แค่ 1 ตัว
4. **ใช้เมื่อมี:** หลาย URL แสดงเนื้อหาเดียวกัน

### 🔍 ตัวอย่างกรณีที่ต้องใช้:
```
https://example.com/page
https://example.com/page/
https://example.com/page?utm_source=google
https://www.example.com/page
```
→ ทั้งหมดควร canonical ไปที่ `https://example.com/page`

### ❌ ตัวอย่างที่ไม่ดี:
```html
<link rel="canonical" href="/index.html">  <!-- ใช้ relative URL -->
<link rel="canonical" href="index.html">  <!-- ไม่มี self-reference -->
```

### ✅ ตัวอย่างที่ดี:
```html
<link rel="canonical" href="https://localhost:81/Neo/index.html">
```

---

## 5. Image `alt` Attributes

### 📖 คืออะไร?
- **Alt text** คือข้อความอธิบายรูปภาพ
- ช่วยให้ Screen Reader อ่านให้ผู้พิการทางสายตา
- ช่วยให้ Search Engine เข้าใจว่ารูปภาพเกี่ยวกับอะไร

### ✅ ตัวอย่างจากโค้ด:
```html
<img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&h=600&fit=crop&auto=format&q=80" 
     alt="Neo Solar Energy" 
     class="company-image" 
     fetchpriority="high" 
     width="800" 
     height="600">
```

### 📋 หลักการเขียน Alt Text ที่ดี:
1. **อธิบายรูปภาพ:** บอกว่ารูปภาพแสดงอะไร
2. **สั้นกระชับ:** ประมาณ 5-15 คำ
3. **มี Keyword:** ใส่คำสำคัญที่เกี่ยวข้อง (แต่ไม่ spam)
4. **ทุกรูปต้องมี:** แม้แต่ decorative images ก็ควรมี alt="" (ว่างเปล่า)
5. **ไม่ซ้ำกัน:** แต่ละรูปควรมี alt text ต่างกัน

### ❌ ตัวอย่างที่ไม่ดี:
```html
<img src="logo.png" alt="logo">  <!-- ไม่เฉพาะเจาะจง -->
<img src="product.jpg" alt="product product product">  <!-- Spam keyword -->
<img src="image.jpg">  <!-- ไม่มี alt attribute -->
```

### ✅ ตัวอย่างที่ดี:
```html
<img src="solar-panel.jpg" alt="Solar panel installation on rooftop">
<img src="logo.png" alt="Neo Advance Technology logo">
<img src="decorative-line.png" alt="">  <!-- Decorative image -->
```

---

## 6. Descriptive Link Text

### 📖 คืออะไร?
- **Link text** คือข้อความที่อยู่ใน `<a>` tag
- ควรบอกชัดเจนว่าลิงก์นี้ไปที่ไหน หรือทำอะไร

### ✅ ตัวอย่างจากโค้ด:
```html
<a href="../company1/th/index.html" class="company-card company-1">
    <div class="company-details">
        <div class="company-btn">เข้าสู่เว็บไซต์ →</div>
    </div>
</a>
```

### 📋 หลักการเขียน Link Text ที่ดี:
1. **บอกชัดเจน:** บอกว่าลิงก์นี้ไปที่ไหน
2. **ไม่ใช้ "คลิกที่นี่":** หลีกเลี่ยงคำทั่วไป
3. **มี Keyword:** ใส่คำสำคัญที่เกี่ยวข้อง
4. **อ่านเข้าใจ:** อ่านแล้วรู้ว่าลิงก์นี้ทำอะไร
5. **ไม่ซ้ำกัน:** แต่ละลิงก์ควรมีข้อความต่างกัน

### ❌ ตัวอย่างที่ไม่ดี:
```html
<a href="/about.html">คลิกที่นี่</a>  <!-- ไม่บอกชัดเจน -->
<a href="/products.html">อ่านเพิ่มเติม</a>  <!-- ไม่เฉพาะเจาะจง -->
<a href="/contact.html">here</a>  <!-- สั้นเกินไป -->
```

### ✅ ตัวอย่างที่ดี:
```html
<a href="/about.html">เกี่ยวกับเรา</a>
<a href="/products.html">ดูสินค้าทั้งหมด</a>
<a href="/contact.html">ติดต่อเรา</a>
<a href="../company1/th/index.html">เข้าสู่เว็บไซต์ Neo Solar Energy →</a>
```

---

## 7. Crawlable Links

### 📖 คืออะไร?
- **Crawlable links** คือลิงก์ที่ Search Engine สามารถเข้าถึงและติดตามได้
- Google Bot ต้องสามารถคลิกและไปยังหน้าถัดไปได้

### ✅ ตัวอย่างจากโค้ด:
```html
<a href="../company1/th/index.html" class="company-card company-1">
    <!-- Content -->
</a>
```

### 📋 หลักการทำให้ลิงก์ Crawlable:
1. **ใช้ `<a>` tag:** ใช้ HTML anchor tag
2. **มี `href` attribute:** ต้องมี URL ที่ถูกต้อง
3. **ไม่ใช้ JavaScript:** หลีกเลี่ยง `onclick` แทน `href`
4. **ไม่ใช้ `display: none`:** หลีกเลี่ยงการซ่อนลิงก์
5. **ไม่ใช้ `robots.txt` block:** อย่าบล็อกลิงก์ใน robots.txt

### ❌ ตัวอย่างที่ไม่ดี:
```html
<!-- ใช้ JavaScript แทน href -->
<a onclick="window.location='/page.html'">Go to page</a>

<!-- ซ่อนลิงก์ -->
<a href="/page.html" style="display: none;">Hidden link</a>

<!-- ไม่มี href -->
<a>Click me</a>

<!-- ใช้ button แทน link -->
<button onclick="window.location='/page.html'">Go to page</button>
```

### ✅ ตัวอย่างที่ดี:
```html
<!-- ใช้ <a> tag พร้อม href -->
<a href="../company1/th/index.html" class="company-card">
    <div class="company-details">
        <div class="company-btn">เข้าสู่เว็บไซต์ →</div>
    </div>
</a>

<!-- ใช้ absolute URL -->
<a href="https://example.com/page.html">Go to page</a>

<!-- ใช้ relative URL -->
<a href="/about.html">About us</a>
```

### 🔍 วิธีตรวจสอบ:
1. **เปิด DevTools:** กด F12
2. **ดู Network tab:** ตรวจสอบว่ามี request ไปยัง URL
3. **ใช้ Google Search Console:** ตรวจสอบว่า Google Bot crawl ได้
4. **ใช้ Lighthouse:** ตรวจสอบว่า "Links are crawlable" ผ่าน

---

## 📊 สรุป Checklist On-Page SEO

### ✅ ต้องมีทุกหน้า:
- [ ] `<title>` element (50-60 ตัวอักษร, มี keyword)
- [ ] `<meta name="description">` (150-160 ตัวอักษร, ดึงดูด)
- [ ] `<link rel="canonical">` (absolute URL, self-reference)
- [ ] `<link rel="alternate" hreflang>` (ทุกเวอร์ชันภาษา)
- [ ] `alt` attribute ในทุก `<img>` tag
- [ ] Descriptive text ในทุก `<a>` tag
- [ ] Crawlable links (ใช้ `<a href>` ไม่ใช่ JavaScript)

### 🎯 ผลลัพธ์:
- ✅ **SEO Score: 100/100** - ผ่านทุกข้อตรวจสอบ
- ✅ **Google เข้าใจเนื้อหา** - จัดอันดับได้ดีขึ้น
- ✅ **ผู้ใช้ค้นหาเจอ** - แสดงผลใน SERP ถูกต้อง

---

## 🔗 เอกสารอ้างอิง

- [Google Search Central - On-Page SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Moz - On-Page SEO Guide](https://moz.com/learn/seo/on-page-seo)
- [Ahrefs - On-Page SEO Checklist](https://ahrefs.com/blog/on-page-seo/)

