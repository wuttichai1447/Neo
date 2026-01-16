// Cookie Consent Banner - Free Version
// รองรับ PDPA และ GDPR
// Version 2.0 - Enhanced for Legal Compliance
// Version 2.1 - Multi-language Support (Thai & English)

(function() {
    'use strict';

    // Detect language from HTML lang attribute or URL path
    function getLanguage() {
        const htmlLang = document.documentElement.lang || document.querySelector('html').getAttribute('lang');
        const path = window.location.pathname.toLowerCase();
        
        if (htmlLang && htmlLang.startsWith('en')) {
            return 'en';
        } else if (htmlLang && htmlLang.startsWith('th')) {
            return 'th';
        } else if (path.includes('/en/') || path.endsWith('/en') || path.includes('/en/index.html')) {
            return 'en';
        } else if (path.includes('/th/') || path.endsWith('/th') || path.includes('/th/index.html')) {
            return 'th';
        }
        
        // Default to Thai
        return 'th';
    }

    // Language texts
    const TEXTS = {
        th: {
            banner: {
                title: '🍪 การใช้คุกกี้ (Cookies)',
                description: 'เว็บไซต์นี้ใช้คุกกี้เพื่อปรับปรุงประสบการณ์การใช้งานของคุณ และเพื่อให้เว็บไซต์ทำงานได้อย่างถูกต้อง คุณสามารถเลือกยอมรับหรือปฏิเสธได้',
                privacyPolicy: 'นโยบายความเป็นส่วนตัว',
                cookiePolicy: 'นโยบายคุกกี้',
                settings: 'ตั้งค่าคุกกี้',
                acceptAll: 'ยอมรับทั้งหมด',
                declineAll: 'ปฏิเสธทั้งหมด'
            },
            settings: {
                title: 'ตั้งค่าคุกกี้',
                save: 'บันทึกการตั้งค่า',
                required: '(จำเป็น)'
            },
            categories: {
                necessary: {
                    name: 'คุกกี้ที่จำเป็น',
                    description: 'คุกกี้เหล่านี้จำเป็นสำหรับการทำงานของเว็บไซต์ ไม่สามารถปิดการใช้งานได้'
                },
                analytics: {
                    name: 'คุกกี้วิเคราะห์',
                    description: 'คุกกี้เหล่านี้ช่วยให้เราวิเคราะห์การใช้งานเว็บไซต์เพื่อปรับปรุงประสบการณ์'
                },
                marketing: {
                    name: 'คุกกี้การตลาด',
                    description: 'คุกกี้เหล่านี้ใช้เพื่อแสดงโฆษณาที่เกี่ยวข้องกับคุณ'
                }
            }
        },
        en: {
            banner: {
                title: '🍪 Cookie Usage',
                description: 'This website uses cookies to improve your experience and to ensure the website functions correctly. You can choose to accept or decline.',
                privacyPolicy: 'Privacy Policy',
                cookiePolicy: 'Cookie Policy',
                settings: 'Cookie Settings',
                acceptAll: 'Accept All',
                declineAll: 'Decline All'
            },
            settings: {
                title: 'Cookie Settings',
                save: 'Save Settings',
                required: '(Required)'
            },
            categories: {
                necessary: {
                    name: 'Necessary Cookies',
                    description: 'These cookies are essential for the website to function properly and cannot be disabled.'
                },
                analytics: {
                    name: 'Analytics Cookies',
                    description: 'These cookies help us analyze website usage to improve user experience.'
                },
                marketing: {
                    name: 'Marketing Cookies',
                    description: 'These cookies are used to display relevant advertisements to you.'
                }
            }
        }
    };

    // Get current language and texts
    function getCurrentTexts() {
        const lang = getLanguage();
        return TEXTS[lang] || TEXTS['th']; // Fallback to Thai if language not found
    }

    // Get Cookie Categories based on current language
    function getCookieCategories() {
        const texts = getCurrentTexts();
        return {
            necessary: {
                name: texts.categories.necessary.name,
                description: texts.categories.necessary.description,
                required: true
            },
            analytics: {
                name: texts.categories.analytics.name,
                description: texts.categories.analytics.description,
                required: false
            },
            marketing: {
                name: texts.categories.marketing.name,
                description: texts.categories.marketing.description,
                required: false
            }
        };
    }

    // ตรวจสอบว่าผู้ใช้ยินยอมแล้วหรือยัง
    function hasConsent() {
        return localStorage.getItem('cookieConsent') !== null;
    }

    // ตรวจสอบว่ายินยอมในหมวดหมู่เฉพาะหรือไม่
    function hasCategoryConsent(category) {
        const consent = localStorage.getItem('cookieConsent');
        if (!consent) return false;
        
        try {
            const consentData = JSON.parse(consent);
            const categories = getCookieCategories();
            return consentData[category] === true || (categories[category] && categories[category].required);
        } catch (e) {
            // Fallback สำหรับข้อมูลเก่า
            return consent === 'accepted';
        }
    }

    // บันทึกการยินยอม
    function setConsent(consentData) {
        const consent = typeof consentData === 'object' ? consentData : {
            necessary: true, // จำเป็นเสมอ
            analytics: consentData === true || consentData === 'accepted',
            marketing: consentData === true || consentData === 'accepted',
            date: new Date().toISOString()
        };
        
        localStorage.setItem('cookieConsent', JSON.stringify(consent));
        localStorage.setItem('cookieConsentDate', new Date().toISOString());
        
        // จัดการ scripts ตามการยินยอม
        manageScripts(consent);
        
        // ลบ cookies ที่ไม่ได้รับอนุญาต
        manageCookies(consent);
    }

    // จัดการ Scripts ตามการยินยอม
    function manageScripts(consent) {
        // Google Analytics
        if (consent.analytics) {
            loadGoogleAnalytics();
        } else {
            // ถ้าปฏิเสธ - ลบ Google Analytics script
            removeGoogleAnalytics();
        }
        
        // Facebook Pixel (ถ้าใช้)
        if (consent.marketing) {
            // loadFacebookPixel(); // เปิดใช้เมื่อต้องการ
        } else {
            // removeFacebookPixel(); // เปิดใช้เมื่อต้องการ
        }
    }

    // โหลด Google Analytics
    function loadGoogleAnalytics() {
        // ตรวจสอบว่าโหลดแล้วหรือยัง
        if (window.gtag || document.getElementById('google-analytics-script')) {
            return;
        }

        // ตรวจสอบว่ามี GA_MEASUREMENT_ID หรือไม่ (คุณต้องตั้งค่าเอง)
        const GA_MEASUREMENT_ID = window.GA_MEASUREMENT_ID || 'G-XXXXXXXXXX'; // เปลี่ยนเป็น ID ของคุณ
        
        if (GA_MEASUREMENT_ID === 'G-XXXXXXXXXX') {
            console.warn('Cookie Consent: กรุณาตั้งค่า GA_MEASUREMENT_ID ใน window.GA_MEASUREMENT_ID');
            return;
        }

        // โหลด Google Analytics script
        const script1 = document.createElement('script');
        script1.async = true;
        script1.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_MEASUREMENT_ID;
        script1.id = 'google-analytics-script';
        document.head.appendChild(script1);

        // ตั้งค่า gtag
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', GA_MEASUREMENT_ID, {
            'anonymize_ip': true // ปกป้องความเป็นส่วนตัว
        });
    }

    // ลบ Google Analytics
    function removeGoogleAnalytics() {
        // ลบ script
        const script = document.getElementById('google-analytics-script');
        if (script) {
            script.remove();
        }

        // ลบ gtag function
        if (window.gtag) {
            delete window.gtag;
        }

        // ลบ dataLayer
        if (window.dataLayer) {
            window.dataLayer = [];
        }
    }

    // จัดการ Cookies ตามการยินยอม
    function manageCookies(consent) {
        // ถ้าปฏิเสธ analytics - ลบ analytics cookies
        if (!consent.analytics) {
            deleteCookie('_ga');
            deleteCookie('_gid');
            deleteCookie('_gat');
            deleteCookie('_ga_');
        }
        
        // ถ้าปฏิเสธ marketing - ลบ marketing cookies
        if (!consent.marketing) {
            deleteCookie('_fbp');
            deleteCookie('_fbc');
            deleteCookie('fr');
        }
    }

    // ลบ Cookie
    function deleteCookie(name) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=' + window.location.hostname;
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.' + window.location.hostname;
    }

    // สร้าง Cookie Banner
    function createCookieBanner() {
        // ตรวจสอบว่ามี banner อยู่แล้วหรือยัง
        if (document.getElementById('cookie-consent-banner')) {
            return;
        }

        const texts = getCurrentTexts();
        const banner = document.createElement('div');
        banner.id = 'cookie-consent-banner';
        banner.className = 'cookie-consent-banner';
        banner.innerHTML = `
            <div class="cookie-consent-content">
                <div class="cookie-consent-text">
                    <h3>${texts.banner.title}</h3>
                    <p>${texts.banner.description}</p>
                    <div class="cookie-consent-links">
                        <a href="${getLanguage() === 'en' ? 'privacy-policy-en.html' : 'privacy-policy.html'}" class="cookie-consent-link" target="_blank">${texts.banner.privacyPolicy}</a>
                        <span class="cookie-consent-separator">|</span>
                        <a href="${getLanguage() === 'en' ? 'cookie-policy-en.html' : 'cookie-policy.html'}" class="cookie-consent-link" target="_blank">${texts.banner.cookiePolicy}</a>
                    </div>
                </div>
                <div class="cookie-consent-buttons">
                    <button class="cookie-consent-btn cookie-consent-settings" id="cookie-settings">
                        ${texts.banner.settings}
                    </button>
                    <button class="cookie-consent-btn cookie-consent-accept" id="cookie-accept">
                        ${texts.banner.acceptAll}
                    </button>
                    <button class="cookie-consent-btn cookie-consent-decline" id="cookie-decline">
                        ${texts.banner.declineAll}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(banner);

        // Event Listeners
        document.getElementById('cookie-accept').addEventListener('click', function(e) {
            e.preventDefault();
            setConsent({
                necessary: true,
                analytics: true,
                marketing: true,
                date: new Date().toISOString()
            });
            hideBanner();
        });

        document.getElementById('cookie-decline').addEventListener('click', function(e) {
            e.preventDefault();
            setConsent({
                necessary: true, // จำเป็นเสมอ
                analytics: false,
                marketing: false,
                date: new Date().toISOString()
            });
            hideBanner();
        });

        document.getElementById('cookie-settings').addEventListener('click', function(e) {
            e.preventDefault();
            showCookieSettings();
        });
    }

    // แสดงหน้าตั้งค่าคุกกี้
    function showCookieSettings() {
        const currentConsent = hasConsent() ? JSON.parse(localStorage.getItem('cookieConsent')) : {
            necessary: true,
            analytics: false,
            marketing: false
        };

        const texts = getCurrentTexts();
        const categories = getCookieCategories();
        const modal = document.createElement('div');
        modal.id = 'cookie-settings-modal';
        modal.className = 'cookie-settings-modal';
        modal.innerHTML = `
            <div class="cookie-settings-content">
                <div class="cookie-settings-header">
                    <h2>${texts.settings.title}</h2>
                    <button class="cookie-settings-close" id="cookie-settings-close">&times;</button>
                </div>
                <div class="cookie-settings-body">
                    ${Object.keys(categories).map(category => {
                        const cat = categories[category];
                        const isChecked = currentConsent[category] !== false;
                        const isDisabled = cat.required;
                        
                        return `
                            <div class="cookie-category">
                                <div class="cookie-category-header">
                                    <label class="cookie-category-toggle">
                                        <input type="checkbox" 
                                               data-category="${category}" 
                                               ${isChecked ? 'checked' : ''} 
                                               ${isDisabled ? 'disabled' : ''}>
                                        <span class="cookie-category-name">${cat.name}</span>
                                        ${isDisabled ? `<span class="cookie-required">${texts.settings.required}</span>` : ''}
                                    </label>
                                </div>
                                <p class="cookie-category-description">${cat.description}</p>
                            </div>
                        `;
                    }).join('')}
                </div>
                <div class="cookie-settings-footer">
                    <button class="cookie-consent-btn cookie-consent-accept" id="cookie-settings-save">
                        ${texts.settings.save}
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal
        document.getElementById('cookie-settings-close').addEventListener('click', function() {
            modal.remove();
        });

        // Save settings
        document.getElementById('cookie-settings-save').addEventListener('click', function() {
            const consent = {
                necessary: true,
                analytics: document.querySelector('[data-category="analytics"]').checked,
                marketing: document.querySelector('[data-category="marketing"]').checked,
                date: new Date().toISOString()
            };
            setConsent(consent);
            modal.remove();
            hideBanner();
        });
    }

    // ซ่อน Banner
    function hideBanner() {
        const banner = document.getElementById('cookie-consent-banner');
        if (banner) {
            banner.classList.add('cookie-consent-hide');
            setTimeout(function() {
                banner.remove();
            }, 300);
        }
    }

    // ฟังก์ชันหลัก
    function init() {
        // ตรวจสอบว่าผู้ใช้ยินยอมแล้วหรือยัง
        if (!hasConsent()) {
            // รอให้หน้าเว็บโหลดเสร็จก่อน
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', createCookieBanner);
            } else {
                createCookieBanner();
            }
        } else {
            // โหลดการตั้งค่าที่บันทึกไว้
            try {
                const consent = JSON.parse(localStorage.getItem('cookieConsent'));
                // จัดการ scripts ตามการยินยอม
                manageScripts(consent);
                // จัดการ cookies
                manageCookies(consent);
            } catch (e) {
                // ถ้าข้อมูลเสียหาย ให้แสดง banner ใหม่
                localStorage.removeItem('cookieConsent');
                createCookieBanner();
            }
        }
    }

    // เริ่มทำงาน
    init();

    // Export functions สำหรับใช้งานภายนอก
    window.CookieConsent = {
        hasConsent: hasConsent,
        hasCategoryConsent: hasCategoryConsent,
        setConsent: setConsent,
        showBanner: createCookieBanner,
        hideBanner: hideBanner,
        showSettings: showCookieSettings
    };
})();
