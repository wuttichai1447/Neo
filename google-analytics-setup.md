# วิธีตั้งค่า Google Analytics กับ Cookie Consent

## ขั้นตอนการตั้งค่า

### 1. รับ Google Analytics Measurement ID
1. ไปที่ [Google Analytics](https://analytics.google.com/)
2. สร้าง Property ใหม่ (ถ้ายังไม่มี)
3. คัดลอก **Measurement ID** (รูปแบบ: `G-XXXXXXXXXX`)

### 2. เพิ่มโค้ดใน HTML

เพิ่มโค้ดนี้ใน `<head>` ของทุกหน้า HTML **ก่อน** `cookie-consent.js`:

```html
<script>
    // ตั้งค่า Google Analytics Measurement ID
    window.GA_MEASUREMENT_ID = 'G-XXXXXXXXXX'; // เปลี่ยนเป็น ID ของคุณ
</script>
<script src="cookie-consent.js"></script>
```

### 3. ตัวอย่างการใช้งาน

#### ใน `index.html`:
```html
<head>
    ...
    <script>
        window.GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
    </script>
    <script src="cookie-consent.js"></script>
</head>
```

#### ใน `company1/index.html`:
```html
<head>
    ...
    <script>
        window.GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
    </script>
    <script src="../cookie-consent.js"></script>
</head>
```

#### ใน `company2/index.html`:
```html
<head>
    ...
    <script>
        window.GA_MEASUREMENT_ID = 'G-XXXXXXXXXX';
    </script>
    <script src="../cookie-consent.js"></script>
</head>
```

## วิธีทำงาน

1. **เมื่อผู้ใช้ยังไม่ยินยอม**: Google Analytics จะ **ไม่โหลด** เลย
2. **เมื่อผู้ใช้ยินยอม Analytics**: Google Analytics จะโหลดอัตโนมัติ
3. **เมื่อผู้ใช้ปฏิเสธ Analytics**: Google Analytics จะไม่โหลด และลบ cookies ที่เกี่ยวข้อง

## ข้อควรระวัง

- ⚠️ **อย่าเพิ่ม Google Analytics script โดยตรงใน HTML** เพราะจะทำให้ผิดกฎหมาย
- ✅ ใช้ระบบ Cookie Consent ที่เราสร้างไว้เท่านั้น
- ✅ ตั้งค่า `GA_MEASUREMENT_ID` ในทุกหน้า HTML

## การทดสอบ

1. เปิดเว็บในโหมด Incognito/Private
2. ตรวจสอบว่า Google Analytics ไม่โหลด (ดูใน Network tab)
3. กด "ยอมรับทั้งหมด" หรือเลือก "คุกกี้วิเคราะห์"
4. ตรวจสอบว่า Google Analytics โหลดแล้ว

## หมายเหตุ

- ระบบจะใช้ `anonymize_ip: true` เพื่อปกป้องความเป็นส่วนตัว
- ถ้าไม่ตั้งค่า `GA_MEASUREMENT_ID` ระบบจะแสดง warning ใน console แต่จะไม่ error

