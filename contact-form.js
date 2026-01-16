/**
 * Contact Form Handler
 * จัดการการส่งข้อมูลฟอร์มติดต่อไปยัง API
 */

(function() {
    'use strict';

    // ตรวจสอบว่ามี form หรือไม่
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    // ฟังก์ชันแสดงข้อความ
    function showMessage(message, type = 'success') {
        if (!formMessage) return;
        
        formMessage.style.display = 'block';
        formMessage.textContent = message;
        formMessage.style.backgroundColor = type === 'success' ? '#d4edda' : '#f8d7da';
        formMessage.style.color = type === 'success' ? '#155724' : '#721c24';
        formMessage.style.border = `1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'}`;

        // ซ่อนข้อความหลังจาก 5 วินาที
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }

    // ฟังก์ชันตั้งค่าสถานะปุ่ม
    function setButtonState(loading) {
        if (!submitBtn) return;
        
        if (loading) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'กำลังส่ง...';
            submitBtn.style.opacity = '0.6';
            submitBtn.style.cursor = 'not-allowed';
        } else {
            submitBtn.disabled = false;
            submitBtn.textContent = 'ส่งข้อความ';
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'pointer';
        }
    }

    // ฟังก์ชันส่งข้อมูล
    async function submitForm(formData) {
        // ตรวจสอบว่าใช้ API path ไหน (XAMPP หรือ Vercel)
        // สำหรับ XAMPP: ใช้ relative path
        // สำหรับ Vercel: ใช้ /api/contact
        const apiUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
            ? '../api/contact.php'  // สำหรับ XAMPP
            : '/api/contact';       // สำหรับ Vercel

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || data.details || 'เกิดข้อผิดพลาดในการส่งข้อมูล');
            }

            return { success: true, data };
        } catch (error) {
            console.error('Form submission error:', error);
            throw error;
        }
    }

    // Event Listener สำหรับ form submit
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // เก็บข้อมูลจาก form
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            projectType: document.getElementById('projectType').value,
            message: document.getElementById('message').value.trim()
        };

        // Validate ข้อมูล
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
            showMessage('กรุณากรอกข้อมูลให้ครบถ้วน', 'error');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showMessage('กรุณากรอกอีเมลให้ถูกต้อง', 'error');
            return;
        }

        // ตั้งค่าสถานะปุ่มเป็น loading
        setButtonState(true);

        try {
            // ส่งข้อมูล
            const result = await submitForm(formData);

            if (result.success) {
                // สำเร็จ
                showMessage('ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็วที่สุด', 'success');
                
                // ล้าง form
                form.reset();
            }
        } catch (error) {
            // เกิดข้อผิดพลาด
            showMessage(error.message || 'เกิดข้อผิดพลาดในการส่งข้อมูล กรุณาลองใหม่อีกครั้ง', 'error');
        } finally {
            // ตั้งค่าสถานะปุ่มกลับเป็นปกติ
            setButtonState(false);
        }
    });
})();

