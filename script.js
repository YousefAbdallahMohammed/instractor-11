// وظيفة تبديل العرض بين الصفحات
function showView(viewId) {
    // إخفاء جميع العروض
    document.querySelectorAll('.page-view').forEach(view => {
        view.classList.remove('active');
    });

    // إظهار العرض المطلوب
    const activeView = document.getElementById(viewId);
    if (activeView) {
        activeView.classList.add('active');
    }

    // تحديث الحالة النشطة في الشريط الجانبي وتغيير العنوان
    document.querySelectorAll('.nav-menu li').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-view') === viewId) {
            item.classList.add('active');
        }
    });

    // تحديث عنوان الصفحة الرئيسي
    const titleMap = {
        'dashboard': 'الصفحه الرئيسيه',
        'courses': 'دوراتي',
        'sessions': 'الجلسات',
        'attendance': 'تسجيل الحضور',
        'profile': 'ملفي الشخصي',
        'course-details': 'تفاصيل الدورة',
        'session-details': 'تفاصيل الجلسة'
    };
    const mainTitle = document.getElementById('page-main-title');
    if (mainTitle) {
         // إذا كان viewId موجوداً في titleMap، استخدمه، وإلا استخدم 'مهارات'
         mainTitle.textContent = titleMap[viewId] || 'بوابة المحاضر';
    }
}

// وظيفة لعرض تفاصيل الدورة وتعبئة البيانات (Course Details)
function showCourseDetails(title, totalSessions, startDate, location, enrolled, completed) {
    // 1. التبديل إلى عرض تفاصيل الدورة
    showView('course-details');

    // 2. تعبئة العنوان والمعلومات
    document.getElementById('course-details-title').textContent = title;
    const statsInfo = document.getElementById('course-stats-info');
    if (statsInfo) {
        statsInfo.innerHTML = `
            <p><strong>الإجمالي:</strong> ${totalSessions} جلسة</p>
            <p><strong>المكتمل:</strong> ${completed} جلسة</p>
            <p><strong>تاريخ البدء:</strong> ${startDate}</p>
            <p><strong>القاعة:</strong> ${location}</p>
            <p><strong>عدد الطلاب:</strong> ${enrolled}</p>
        `;
    }

    // 3. تحديث أعداد علامات التبويب (Tabs info)
    document.getElementById('completed-sessions-count').textContent = completed;
    document.getElementById('total-sessions-count').textContent = totalSessions;
    
    // تأكد من أن علامة التبويب الافتراضية (الجلسات) هي النشطة
    changeTab('course-details', 'sessions-tab', document.querySelector('#course-details .tab-header .tab-button:first-child'));
}


// وظيفة لتغيير علامات التبويب داخل عرض معين (Tabs)
function changeTab(pageId, tabId, clickedButton) {
    // إخفاء جميع محتويات التبويبات في هذه الصفحة
    document.querySelectorAll(`#${pageId} .tab-content`).forEach(tab => {
        tab.classList.remove('active');
    });

    // إزالة حالة النشاط من جميع الأزرار
    document.querySelectorAll(`#${pageId} .tab-header .tab-button`).forEach(btn => {
        btn.classList.remove('active');
    });

    // إظهار محتوى التبويب المطلوب
    const activeTab = document.getElementById(tabId);
    if (activeTab) {
        activeTab.classList.add('active');
    }

    // تفعيل زر التبويب النشط
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
}


// وظيفة لفتح نموذج منبثق (Modal)
function openModal(modalId, isEdit = false) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
    }
    
    // منطق إضافي لتغيير عنوان النموذج من "إضافة" إلى "تعديل"
    if (modalId === 'add-session-modal') {
        const titleElement = document.getElementById('session-modal-title');
        const courseSelect = document.getElementById('edit-course');
        if (titleElement) {
            titleElement.textContent = isEdit ? 'تعديل الجلسة' : 'إضافة جلسة';
        }
        if (courseSelect) {
             // إظهار أو إخفاء حقل اختيار الدورة في وضع التعديل (عادة لا يُسمح بتغيير الدورة عند التعديل)
             courseSelect.style.display = isEdit ? 'none' : 'block'; 
        }
    }
}

// وظيفة لإغلاق نموذج منبثق (Modal)
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// البدء الافتراضي عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    // اضبط العرض الأولي على 'لوحة القيادة'
    showView('dashboard');

    // إغلاق النموذج عند النقر خارج محتواه
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal(modal.id);
            }
        });
    });
});