# วิธีเพิ่มรูปภาพใน Modal ของแต่ละโปรเจค

## วิธีการเพิ่มรูปภาพ

### วิธีที่ 1: เพิ่มหลายรูปภาพ (แนะนำ)

ใช้ attribute `data-images` โดยใส่ path ของรูปภาพเป็น JSON array:

```html
<div class="group cursor-pointer portfolio-item" 
     data-category="website" 
     data-title="ชื่อโปรเจค" 
     data-description="คำอธิบายโปรเจค" 
     data-images='["../assets/images/รูป1.png", "../assets/images/รูป2.png", "../assets/images/รูป3.png"]'>
    <!-- HTML ของ portfolio item -->
</div>
```

**ตัวอย่าง:**
```html
<div class="group cursor-pointer portfolio-item" 
     data-category="webapp" 
     data-title="Customizable Map Directory" 
     data-description="แพลตฟอร์มจัดการแผนผังอาคารที่ทันสมัย" 
     data-images='["../assets/images/Ntechdigitalpark.png", "../assets/images/Fresh.png", "../assets/images/NtechLine.png"]'>
    <div class="relative overflow-hidden rounded-2xl shadow-lg">
        <img src="../assets/images/Ntechdigitalpark.png" alt="..." class="...">
        <!-- ... -->
    </div>
</div>
```

### วิธีที่ 2: เพิ่มรูปเดียว

ใช้ attribute `data-image` สำหรับรูปเดียว:

```html
<div class="group cursor-pointer portfolio-item" 
     data-category="website" 
     data-title="ชื่อโปรเจค" 
     data-description="คำอธิบายโปรเจค" 
     data-image="../assets/images/รูปภาพ.png">
    <!-- HTML ของ portfolio item -->
</div>
```

**ตัวอย่าง:**
```html
<div class="group cursor-pointer portfolio-item" 
     data-category="website" 
     data-title="FRESHX" 
     data-description="ระบบดูแลร้านอาหารและโรงแรม" 
     data-image="../assets/images/Fresh.png">
    <div class="relative overflow-hidden rounded-2xl shadow-lg">
        <img src="../assets/images/Fresh.png" alt="..." class="...">
        <!-- ... -->
    </div>
</div>
```

## ข้อควรระวัง

1. **Path ของรูปภาพ**: ใช้ relative path จากไฟล์ `company2/th/index.html`
   - ถ้ารูปอยู่ใน `company2/assets/images/` → ใช้ `../assets/images/ชื่อไฟล์.png`
   - ถ้ารูปอยู่ใน `assets/images/` → ใช้ `../../assets/images/ชื่อไฟล์.png`

2. **JSON Format**: เมื่อใช้ `data-images` ต้องใส่เป็น JSON array ที่ถูกต้อง
   - ✅ ถูกต้อง: `data-images='["../assets/images/img1.png", "../assets/images/img2.png"]'`
   - ❌ ผิด: `data-images="../assets/images/img1.png, ../assets/images/img2.png"`

3. **Quotes**: ใช้ single quotes (`'`) ครอบ JSON array และ double quotes (`"`) สำหรับแต่ละ path

## ฟีเจอร์ที่รองรับ

เมื่อมีหลายรูปภาพ Modal จะแสดง:
- ✅ ปุ่ม Prev/Next สำหรับเปลี่ยนรูป
- ✅ Thumbnails ด้านล่างสำหรับเลือกรูป
- ✅ Image counter (เช่น "1 / 3")
- ✅ Navigation ด้วยคีย์บอร์ด (Arrow Left/Right)
- ✅ Navigation ด้วยการคลิก thumbnails

## ตัวอย่างการใช้งาน

### ตัวอย่าง 1: โปรเจคที่มี 3 รูป
```html
<div class="group cursor-pointer portfolio-item" 
     data-category="webapp" 
     data-title="ระบบจัดการสอบออนไลน์" 
     data-description="ระบบจัดการสอบออนไลน์สำหรับการสอบประเมินผลการศึกษา" 
     data-images='["../assets/images/exam1.png", "../assets/images/exam2.png", "../assets/images/exam3.png"]'>
    <!-- ... -->
</div>
```

### ตัวอย่าง 2: โปรเจคที่มี 1 รูป
```html
<div class="group cursor-pointer portfolio-item" 
     data-category="website" 
     data-title="E-Commerce Website" 
     data-description="เว็บไซต์ขายของออนไลน์" 
     data-image="../assets/images/ecommerce.png">
    <!-- ... -->
</div>
```

## ขั้นตอนการเพิ่มรูปภาพ

1. **เตรียมรูปภาพ**: วางรูปภาพในโฟลเดอร์ `company2/assets/images/`
2. **แก้ไข HTML**: เพิ่ม `data-images` หรือ `data-image` ใน `<div class="portfolio-item">`
3. **ตรวจสอบ Path**: ตรวจสอบว่า path ของรูปภาพถูกต้อง
4. **ทดสอบ**: เปิดหน้าเว็บและคลิกที่โปรเจคเพื่อดู Modal

## หมายเหตุ

- ถ้าไม่ระบุ `data-images` หรือ `data-image` ระบบจะใช้รูปภาพจาก `<img>` tag ใน portfolio item
- รูปภาพแรกใน `data-images` array จะแสดงเป็นรูปแรกใน Modal
- รูปภาพจะแสดงตามลำดับใน array

