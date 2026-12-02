/**
 * My Developer Portfolio - Main Script
 * ชยพล อุ่นพิชัย (รหัสนักศึกษา: 68219010027)
 * รวม 4 ฟังก์ชันพัฒนาต่อยอด:
 * 01 Project Filter  - ระบบกรองผลงานตามหมวดหมู่
 * 02 Contact Form    - แบบฟอร์มติดต่อพร้อมตรวจสอบข้อมูล (Validation)
 * 03 Dark Mode       - ระบบสลับโหมดสว่างและโหมดมืด (Light/Dark Theme)
 * 04 Project Details - รายละเอียดผลงานเพิ่มเติมผ่าน Modal Popup
 */

document.addEventListener('DOMContentLoaded', () => {
    // =========================================================================
    // ส่วนเดิม: ฟังก์ชันถามชื่อผู้เยี่ยมชมและคำนวณราคาหน้าเว็บเริ่มต้น (Original Logic)
    // =========================================================================
    const ask = (message) => {
        try {
            return prompt(message);
        } catch {
            return null;
        }
    };

    const welcomeMessage = document.getElementById('welcomeMessage');
    const estimateResult = document.getElementById('estimateResult');

    // เรียกฟังก์ชันถามชื่อและจำนวนหน้าเว็บแบบเดิม (ทำงานเฉพาะหน้าหลักที่มี element รองรับ)
    if (welcomeMessage && estimateResult) {
        const visitorName = ask('กรุณากรอกชื่อของคุณ');
        const welcomeName = visitorName?.trim() || 'ผู้เยี่ยมชม';
        welcomeMessage.textContent = `ยินดีต้อนรับคุณ ${welcomeName} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;

        const pageInput = ask('คุณต้องการให้พัฒนาเว็บไซต์จำนวนกี่หน้า?');
        const pageCount = Number(pageInput);

        if (pageInput === null) {
            estimateResult.textContent = 'ยกเลิกการประมาณค่าบริการ';
        } else if (Number.isInteger(pageCount) && pageCount > 0) {
            const totalCost = pageCount * 500;
            estimateResult.textContent = `จำนวน ${pageCount.toLocaleString('th-TH')} หน้า รวมค่าบริการ ${totalCost.toLocaleString('th-TH')} บาท`;
        } else {
            estimateResult.textContent = 'กรุณาเปิดหน้าเว็บอีกครั้งและกรอกจำนวนหน้าเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป';
        }
    }

    // ตัวคำนวณราคาเพิ่มเติมแบบ Interactive (ไม่ต้องรีเฟรชหน้าเว็บ)
    const interactivePageInput = document.getElementById('interactivePageInput');
    const interactiveCalculateBtn = document.getElementById('interactiveCalculateBtn');

    if (interactiveCalculateBtn && interactivePageInput && estimateResult) {
        interactiveCalculateBtn.addEventListener('click', () => {
            const rawVal = interactivePageInput.value.trim();
            const pages = Number(rawVal);

            if (!rawVal || isNaN(pages) || !Number.isInteger(pages) || pages <= 0) {
                estimateResult.textContent = '⚠️ กรุณาระบุจำนวนหน้าเป็นจำนวนเต็มบวกตั้งแต่ 1 ขึ้นไป';
                estimateResult.style.color = '#ef4444';
                return;
            }

            const total = pages * 500;
            estimateResult.textContent = `จำนวน ${pages.toLocaleString('th-TH')} หน้า รวมค่าบริการทั้งสิ้น ${total.toLocaleString('th-TH')} บาท`;
            estimateResult.style.color = 'var(--color-ink)';
        });
    }

    // =========================================================================
    // 03 Dark Mode – ระบบเปลี่ยนธีม (Light / Dark Mode)
    // =========================================================================
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeText = document.getElementById('themeText');
    const htmlElement = document.documentElement;

    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('portfolio_theme', theme);

        if (themeText) {
            themeText.textContent = theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด';
        }

        if (themeToggleBtn) {
            themeToggleBtn.setAttribute(
                'aria-label',
                theme === 'dark' ? 'สลับไปยังโหมดสว่าง' : 'สลับไปยังโหมดมืด'
            );
        }
    };

    // ตรวจสอบค่าธีมที่บันทึกไว้ หรือใช้ System Theme Preference
    const savedTheme = localStorage.getItem('portfolio_theme');
    const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'light');
    applyTheme(initialTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme') || 'light';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            applyTheme(nextTheme);
        });
    }

    // =========================================================================
    // 01 Project Filter – ระบบกรองผลงานตามหมวดหมู่
    // =========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const noProjectsMessage = document.getElementById('noProjectsMessage');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // สลับสถานะ Active ให้กับปุ่มที่ถูกคลิก
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const filterValue = btn.getAttribute('data-filter');
            let visibleCount = 0;

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('is-hidden');
                    visibleCount++;
                } else {
                    card.classList.add('is-hidden');
                }
            });

            // แสดงข้อความเมื่อไม่พบผลงาน
            if (noProjectsMessage) {
                noProjectsMessage.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    });

    // =========================================================================
    // 02 Contact Form – แบบฟอร์มติดต่อพร้อมตรวจสอบความถูกต้อง (Validation)
    // =========================================================================
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const messageInput = document.getElementById('contactMessage');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formAlert = document.getElementById('contactFormAlert');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // เคลียร์ Error เมื่อผู้ใช้เริ่มพิมพ์
    const clearError = (input, errorElement) => {
        input.classList.remove('input-error');
        if (errorElement) errorElement.textContent = '';
    };

    if (nameInput) nameInput.addEventListener('input', () => clearError(nameInput, nameError));
    if (emailInput) emailInput.addEventListener('input', () => clearError(emailInput, emailError));
    if (messageInput) messageInput.addEventListener('input', () => clearError(messageInput, messageError));

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            const nameVal = nameInput ? nameInput.value.trim() : '';
            const emailVal = emailInput ? emailInput.value.trim() : '';
            const messageVal = messageInput ? messageInput.value.trim() : '';

            // ตรวจสอบชื่อ
            if (!nameVal) {
                isValid = false;
                if (nameInput) nameInput.classList.add('input-error');
                if (nameError) nameError.textContent = 'กรุณากรอกชื่อ-นามสกุลของคุณ';
            } else if (nameVal.length < 2) {
                isValid = false;
                if (nameInput) nameInput.classList.add('input-error');
                if (nameError) nameError.textContent = 'ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร';
            } else {
                clearError(nameInput, nameError);
            }

            // ตรวจสอบอีเมล
            if (!emailVal) {
                isValid = false;
                if (emailInput) emailInput.classList.add('input-error');
                if (emailError) emailError.textContent = 'กรุณากรอกอีเมลสำหรับติดต่อกลับ';
            } else if (!emailRegex.test(emailVal)) {
                isValid = false;
                if (emailInput) emailInput.classList.add('input-error');
                if (emailError) emailError.textContent = 'กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (เช่น user@example.com)';
            } else {
                clearError(emailInput, emailError);
            }

            // ตรวจสอบข้อความ
            if (!messageVal) {
                isValid = false;
                if (messageInput) messageInput.classList.add('input-error');
                if (messageError) messageError.textContent = 'กรุณากรอกข้อความที่ต้องการส่ง';
            } else if (messageVal.length < 5) {
                isValid = false;
                if (messageInput) messageInput.classList.add('input-error');
                if (messageError) messageError.textContent = 'ข้อความต้องมีความยาวอย่างน้อย 5 ตัวอักษร';
            } else {
                clearError(messageInput, messageError);
            }

            if (!isValid) {
                if (formAlert) {
                    formAlert.className = 'form-alert alert-error';
                    formAlert.textContent = 'กรุณากรอกข้อมูลในช่องที่จำเป็นให้ถูกต้องครบถ้วน';
                    formAlert.style.display = 'block';
                }
                return;
            }

            // ผ่านการตรวจสอบเรียบร้อย แสดงข้อความแจ้งเตือนความสำเร็จ
            if (formAlert) {
                formAlert.className = 'form-alert alert-success';
                formAlert.innerHTML = `✅ <strong>ขอบคุณคุณ ${nameVal}!</strong> เราได้รับข้อความของคุณเรียบร้อยแล้ว (จำลองการส่งข้อมูลเสร็จสมบูรณ์)`;
                formAlert.style.display = 'block';
            }

            // รีเซ็ตแบบฟอร์ม
            contactForm.reset();

            // ซ่อนข้อความแจ้งเตือนอัตโนมัติเมื่อครบ 6 วินาที
            setTimeout(() => {
                if (formAlert) {
                    formAlert.style.display = 'none';
                }
            }, 6000);
        });
    }

    // =========================================================================
    // 04 Project Details – หน้าต่างแสดงรายละเอียดผลงาน (Modal Popup)
    // =========================================================================
    const projectsData = {
        'portfolio': {
            title: 'My Developer Portfolio',
            category: 'Web Design',
            tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
            description: 'เว็บไซต์แนะนำตัวอย่างเป็นทางการของ ชยพล อุ่นพิชัย (รหัส 68219010027) รวบรวมข้อมูลส่วนตัว ประวัติการศึกษา และผลงานการพัฒนาเว็บ ออกแบบด้วยสไตล์ Minimalist สะอาดตา พร้อมระบบคำนวณราคาหน้าเว็บ และระบบเปลี่ยนธีมเพื่อรองรับผู้ใช้งานทุกกลุ่ม',
            features: [
                'โครงสร้าง Semantic HTML5 รองรับ Accessibility และ SEO',
                'ระบบสลับธีม Dark Mode / Light Mode พร้อมบันทึกค่าลง LocalStorage',
                'ระบบกรองผลงานตามหมวดหมู่ (Project Filter) แสดงผลลื่นไหล',
                'แบบฟอร์มติดต่อพร้อมระบบตรวจสอบความถูกต้องของข้อมูล (Form Validation)',
                'Responsive Web Design ใช้งานได้สมบูรณ์แบบทั้งบนคอมพิวเตอร์และมือถือ'
            ],
            svg: `
                <svg width="280" height="150" viewBox="0 0 280 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="280" height="150" rx="10" fill="#293949"/>
                    <rect x="12" y="12" width="256" height="24" rx="6" fill="#18232e"/>
                    <circle cx="28" cy="24" r="4" fill="#ef4444"/>
                    <circle cx="42" cy="24" r="4" fill="#eab308"/>
                    <circle cx="56" cy="24" r="4" fill="#22c55e"/>
                    <rect x="75" y="19" width="120" height="10" rx="3" fill="#36495b"/>
                    <rect x="20" y="48" width="100" height="85" rx="6" fill="#18232e"/>
                    <circle cx="70" cy="78" r="18" fill="#d77852"/>
                    <rect x="36" y="106" width="68" height="8" rx="4" fill="#60717d"/>
                    <rect x="46" y="118" width="48" height="6" rx="3" fill="#36495b"/>
                    <rect x="132" y="48" width="128" height="14" rx="4" fill="#d77852"/>
                    <rect x="132" y="70" width="115" height="8" rx="4" fill="#60717d"/>
                    <rect x="132" y="84" width="128" height="8" rx="4" fill="#60717d"/>
                    <rect x="132" y="98" width="90" height="8" rx="4" fill="#60717d"/>
                    <rect x="132" y="114" width="60" height="18" rx="4" fill="#d77852"/>
                </svg>
            `
        },
        'gpa-calc': {
            title: 'Student GPA Calculator',
            category: 'Web Application',
            tags: ['HTML5', 'CSS3', 'JavaScript DOM', 'Math Algorithm'],
            description: 'เว็บแอปพลิเคชันช่วยคำนวณผลการเรียนเฉลี่ยสะสม (GPA / GPAX) สำหรับนักเรียนและนักศึกษา ช่วยตัดเกรดอัตโนมัติ คำนวณแต้มระดับคะแนน และจำลองเป้าหมายเกรดในอนาคตได้อย่างสะดวกและแม่นยำ',
            features: [
                'คำนวณเกรดเฉลี่ยแบบ Real-time ทันทีที่มีการปรับแก้รายวิชา',
                'ระบบเพิ่มและลบรายวิชาได้ไม่จำกัดจำนวนตามหลักสูตร',
                'แปลงเกรดอักษร (A, B+, B, C+, C, D+, D, F) เป็นแต้มคะแนนมาตรฐาน',
                'แสดงสรุปหน่วยกิตรวมและเกียรตินิยมที่คาดว่าจะได้รับ'
            ],
            svg: `
                <svg width="280" height="150" viewBox="0 0 280 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="280" height="150" rx="10" fill="#293949"/>
                    <rect x="20" y="20" width="140" height="110" rx="8" fill="#18232e"/>
                    <rect x="30" y="32" width="120" height="24" rx="4" fill="#223242"/>
                    <text x="138" y="49" fill="#22c55e" font-size="14" font-weight="bold" font-family="monospace" text-anchor="end">4.00</text>
                    <rect x="30" y="66" width="24" height="20" rx="4" fill="#36495b"/>
                    <rect x="62" y="66" width="24" height="20" rx="4" fill="#36495b"/>
                    <rect x="94" y="66" width="24" height="20" rx="4" fill="#36495b"/>
                    <rect x="126" y="66" width="24" height="20" rx="4" fill="#d77852"/>
                    <rect x="30" y="96" width="24" height="20" rx="4" fill="#36495b"/>
                    <rect x="62" y="96" width="24" height="20" rx="4" fill="#36495b"/>
                    <rect x="94" y="96" width="24" height="20" rx="4" fill="#36495b"/>
                    <rect x="126" y="96" width="24" height="20" rx="4" fill="#22c55e"/>
                    <circle cx="215" cy="62" r="32" fill="#18232e" stroke="#d77852" stroke-width="4"/>
                    <text x="215" y="68" fill="#d77852" font-size="15" font-weight="bold" text-anchor="middle">GPA</text>
                    <rect x="175" y="106" width="80" height="18" rx="4" fill="#36495b"/>
                </svg>
            `
        },
        'ecommerce': {
            title: 'E-Commerce Product Showcase',
            category: 'Web Design',
            tags: ['HTML5', 'CSS Grid', 'Flexbox', 'Responsive'],
            description: 'หน้าเว็บจำลองร้านค้าสินค้าออนไลน์และอุปกรณ์ไอที จัดระเบียบองค์ประกอบด้วย CSS Grid และ Flexbox มีระบบค้นหา กรองสินค้าตามหมวดหมู่และราคา พร้อมระบบตะกร้าสินค้าจำลองที่ใช้งานง่าย',
            features: [
                'จัดวางเลย์เอาต์แบบ CSS Grid รองรับการย่อขยายหน้าจอแบบ Fluid',
                'ระบบตัวกรองสินค้าตามประเภทและจัดเรียงตามระดับราคา',
                'ระบบจำลองการเพิ่มสินค้าลงในตะกร้าและคำนวณยอดรวมสุทธิ',
                'แอนิเมชัน Hover Card และปุ่มกดที่สวยงามสร้างประสบการณ์ผู้ใช้ที่ดี'
            ],
            svg: `
                <svg width="280" height="150" viewBox="0 0 280 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="280" height="150" rx="10" fill="#293949"/>
                    <rect x="20" y="20" width="70" height="110" rx="6" fill="#18232e"/>
                    <rect x="28" y="28" width="54" height="45" rx="4" fill="#36495b"/>
                    <rect x="28" y="80" width="40" height="7" rx="3" fill="#60717d"/>
                    <rect x="28" y="92" width="28" height="7" rx="3" fill="#d77852"/>
                    <rect x="28" y="106" width="54" height="14" rx="3" fill="#d77852"/>

                    <rect x="105" y="20" width="70" height="110" rx="6" fill="#18232e"/>
                    <rect x="113" y="28" width="54" height="45" rx="4" fill="#36495b"/>
                    <rect x="113" y="80" width="40" height="7" rx="3" fill="#60717d"/>
                    <rect x="113" y="92" width="28" height="7" rx="3" fill="#d77852"/>
                    <rect x="113" y="106" width="54" height="14" rx="3" fill="#d77852"/>

                    <rect x="190" y="20" width="70" height="110" rx="6" fill="#18232e"/>
                    <rect x="198" y="28" width="54" height="45" rx="4" fill="#36495b"/>
                    <rect x="198" y="80" width="40" height="7" rx="3" fill="#60717d"/>
                    <rect x="198" y="92" width="28" height="7" rx="3" fill="#d77852"/>
                    <rect x="198" y="106" width="54" height="14" rx="3" fill="#d77852"/>
                </svg>
            `
        },
        'task-board': {
            title: 'Interactive Task & Todo Board',
            category: 'Frontend Tools',
            tags: ['JavaScript', 'LocalStorage', 'DOM API', 'Productivity'],
            description: 'เว็บแอปพลิเคชันสำหรับบริหารจัดการงานและรายการสิ่งที่ต้องทำประจำวัน (Task & Todo Tracker) มีระบบคัดกรองสถานะงาน การทำเครื่องหมายงานเสร็จสิ้น และการบันทึกข้อมูลถาวรใน Browser LocalStorage',
            features: [
                'จัดเก็บข้อมูลงานทั้งหมดลงใน LocalStorage ข้อมูลไม่สูญหายเมื่อรีเฟรชหน้าเว็บ',
                'ฟังก์ชันเปลี่ยนสถานะงานระหว่าง "รอดำเนินการ" และ "เสร็จสมบูรณ์"',
                'ระบบตัวกรองแสดงเฉพาะงานที่กำลังทำ หรืองานที่เสร็จสิ้นแล้ว',
                'แสดงตัวนับสถิติจำนวนงานคงเหลือเพื่อช่วยบริหารเวลาอย่างมีประสิทธิภาพ'
            ],
            svg: `
                <svg width="280" height="150" viewBox="0 0 280 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="280" height="150" rx="10" fill="#293949"/>
                    <rect x="24" y="20" width="232" height="26" rx="6" fill="#18232e"/>
                    <circle cx="38" cy="33" r="5" fill="#22c55e"/>
                    <rect x="52" y="30" width="120" height="6" rx="3" fill="#60717d"/>
                    <rect x="200" y="26" width="44" height="14" rx="4" fill="#22c55e"/>

                    <rect x="24" y="56" width="232" height="26" rx="6" fill="#18232e"/>
                    <circle cx="38" cy="69" r="5" fill="#eab308"/>
                    <rect x="52" y="66" width="140" height="6" rx="3" fill="#f0f4f8"/>
                    <rect x="200" y="62" width="44" height="14" rx="4" fill="#d77852"/>

                    <rect x="24" y="92" width="232" height="26" rx="6" fill="#18232e"/>
                    <circle cx="38" cy="105" r="5" fill="#eab308"/>
                    <rect x="52" y="102" width="95" height="6" rx="3" fill="#f0f4f8"/>
                    <rect x="200" y="98" width="44" height="14" rx="4" fill="#d77852"/>
                </svg>
            `
        }
    };

    const projectModal = document.getElementById('projectModal');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalCloseFooterBtn = document.getElementById('modalCloseFooterBtn');

    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');
    const modalTags = document.getElementById('modalTags');
    const modalDescription = document.getElementById('modalDescription');
    const modalFeatures = document.getElementById('modalFeatures');
    const modalGraphic = document.getElementById('modalGraphic');

    const openModal = (projectId) => {
        const data = projectsData[projectId];
        if (!data || !projectModal) return;

        modalTitle.textContent = data.title;
        modalCategory.textContent = data.category;
        modalDescription.textContent = data.description;
        modalGraphic.innerHTML = data.svg;

        // Render Tags
        modalTags.innerHTML = '';
        data.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        // Render Features
        modalFeatures.innerHTML = '';
        data.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            modalFeatures.appendChild(li);
        });

        projectModal.classList.add('modal-open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-active');
    };

    const closeModal = () => {
        if (!projectModal) return;
        projectModal.classList.remove('modal-open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-active');
    };

    // เชื่อมต่อปุ่มดูรายละเอียดทุกปุ่ม
    const detailButtons = document.querySelectorAll('.view-details-btn');
    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = btn.getAttribute('data-project-id');
            openModal(projectId);
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);

    // ปิดหน้าต่างเมื่อกดปุ่ม Escape บนคีย์บอร์ด
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && projectModal && projectModal.classList.contains('modal-open')) {
            closeModal();
        }
    });

    // =========================================================================
    // 05 Register Form – หน้าแบบฟอร์มสมัครสมาชิก (Register Page)
    // =========================================================================
    const registerForm = document.getElementById('registerForm');
    const togglePasswordBtn = document.getElementById('togglePasswordBtn');
    const regPasswordInput = document.getElementById('regPassword');
    const registerFormAlert = document.getElementById('registerFormAlert');
    const registerSummary = document.getElementById('registerSummary');

    if (togglePasswordBtn && regPasswordInput) {
        togglePasswordBtn.addEventListener('click', () => {
            const isHidden = regPasswordInput.type === 'password';
            regPasswordInput.type = isHidden ? 'text' : 'password';
            togglePasswordBtn.textContent = isHidden ? 'ซ่อน' : 'แสดง';
        });
    }

    if (registerForm) {
        const escapeHtml = (str) => String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const fullName = document.getElementById('regFullName')?.value.trim() || '';
            const email = document.getElementById('regEmail')?.value.trim() || '';
            const phone = document.getElementById('regPhone')?.value.trim() || '';
            const birthdate = document.getElementById('regBirthdate')?.value || '';
            const education = document.getElementById('regEducation')?.value || '';
            const genderEl = registerForm.querySelector('input[name="gender"]:checked');
            const gender = genderEl ? genderEl.value : '-';
            const checkedHobbies = Array.from(
                registerForm.querySelectorAll('input[name="hobbies"]:checked')
            ).map(cb => cb.value);

            if (registerFormAlert) {
                registerFormAlert.className = 'form-alert alert-success';
                registerFormAlert.innerHTML = `✅ <strong>สมัครสมาชิกสำเร็จ!</strong> ยินดีต้อนรับคุณ ${escapeHtml(fullName)} เข้าสู่ระบบสมาชิก`;
                registerFormAlert.style.display = 'block';
            }

            if (registerSummary) {
                const hobbiesText = checkedHobbies.length > 0 ? checkedHobbies.join(', ') : 'ไม่ได้ระบุ';
                registerSummary.innerHTML = `
                    <h3>ข้อมูลการสมัครสมาชิกของคุณ</h3>
                    <ul class="register-summary-list">
                        <li><strong>ชื่อ-นามสกุล:</strong> <span>${escapeHtml(fullName)}</span></li>
                        <li><strong>อีเมล:</strong> <span>${escapeHtml(email)}</span></li>
                        <li><strong>เบอร์โทรศัพท์:</strong> <span>${escapeHtml(phone)}</span></li>
                        <li><strong>วันเดือนปีเกิด:</strong> <span>${escapeHtml(birthdate)}</span></li>
                        <li><strong>เพศ:</strong> <span>${escapeHtml(gender)}</span></li>
                        <li><strong>งานอดิเรก:</strong> <span>${escapeHtml(hobbiesText)}</span></li>
                        <li><strong>ระดับการศึกษา:</strong> <span>${escapeHtml(education)}</span></li>
                    </ul>
                `;
                registerSummary.style.display = 'block';
                registerSummary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });

        registerForm.addEventListener('reset', () => {
            if (registerFormAlert) {
                registerFormAlert.style.display = 'none';
                registerFormAlert.textContent = '';
            }
            if (registerSummary) {
                registerSummary.style.display = 'none';
                registerSummary.innerHTML = '';
            }
            if (regPasswordInput && togglePasswordBtn) {
                regPasswordInput.type = 'password';
                togglePasswordBtn.textContent = 'แสดง';
            }
        });
    }
});
