document.addEventListener('DOMContentLoaded', function() {
  // ฟังก์ชันสำหรับเปลี่ยนภาษา
  function setupLanguageSwitcher() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const htmlTag = document.documentElement;

    // ตั้งค่าภาษาเริ่มต้น
    const savedLang = localStorage.getItem('language') || 'th';
    htmlTag.setAttribute('lang', savedLang);
    
    // ไฮไลท์ปุ่มภาษาที่เลือก
    langButtons.forEach(btn => {
      if (btn.dataset.lang === savedLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // เพิ่ม event listeners ให้กับปุ่มสลับภาษาทั้งหมด
    langButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const language = btn.dataset.lang;
        
        // อัปเดต HTML lang attribute
        htmlTag.setAttribute('lang', language);
        
        // บันทึกการเลือกภาษา
        localStorage.setItem('language', language);
        
        // อัปเดตสถานะปุ่มที่เลือก
        langButtons.forEach(button => {
          if (button.dataset.lang === language) {
            button.classList.add('active');
          } else {
            button.classList.remove('active');
          }
        });
      });
    });
  }

  // ตั้งค่าเมนูมือถือ
  function setupMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.getElementById('overlay');

    if (menuToggle && navMenu && overlay) {
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
      });

      // ปิดเมนูเมื่อคลิกที่ overlay
      overlay.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
      });

      // ปิดเมนูเมื่อคลิกที่ลิงก์
      const navLinks = document.querySelectorAll('.nav-menu a');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          menuToggle.classList.remove('active');
          navMenu.classList.remove('active');
          overlay.classList.remove('active');
        });
      });
    }
  }

  // เรียกใช้งานฟังก์ชัน
  setupLanguageSwitcher();
  setupMobileMenu();
});