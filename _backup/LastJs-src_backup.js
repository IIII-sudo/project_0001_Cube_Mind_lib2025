// ==========================================
// 1. دوال إدارة ملفات تعريف الارتباط والتخزين الآمن للأندرويد
// ==========================================
function setCookie(cname, cvalue, exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = `${cname}=${cvalue};${expires};path=/`;
}

function getCookie(cname) {
    const name = cname + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i].trim();
        if (c.indexOf(name) === 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

function saveStorage(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
    setCookie(key, value, 360);
}

function readStorage(key) {
    try {
        return localStorage.getItem(key) || getCookie(key);
    } catch (e) {
        return getCookie(key);
    }
}

function clearAllCookies() {
    const savedLock = readStorage("loginLockUntil");
    const savedAttempts = readStorage("loginAttemptsCount");

    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i];
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
        if (name && name !== "loginLockUntil" && name !== "loginAttemptsCount") {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
        }
    }
    try {
        localStorage.clear();
        sessionStorage.clear();
    } catch (e) {}

    if (savedLock) saveStorage("loginLockUntil", savedLock);
    if (savedAttempts) saveStorage("loginAttemptsCount", savedAttempts);
}

// ==========================================
// 2. شاشة تحميل الصفحة وإغلاق مودال الانتظار تلقائياً
// ==========================================
function hidePageLoader() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.transition = 'opacity 0.5s ease';
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            loader.classList.add('loader-hidden');
        }, 500);
    }
    document.documentElement.style.overflow = 'auto';
    document.documentElement.style.height = 'auto';
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
}

window.addEventListener('load', () => setTimeout(hidePageLoader, 500));
setTimeout(hidePageLoader, 1500);
window.addEventListener('pageshow', hidePageLoader);

document.addEventListener("DOMContentLoaded", function () {
    const yearElement = document.getElementById("year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const mybutton = document.getElementById("myBtn");
    if (mybutton && mybutton.classList.contains("fa-chevron-circle-up")) {
        mybutton.classList.replace("fa-chevron-circle-up", "fa-chevron-up");
    }

    const downloadTriggers = document.querySelectorAll('[data-bs-target="#exampleModal2"], .table .btn, .tableLink');
    downloadTriggers.forEach(btn => {
        btn.addEventListener('click', function () {
            const loader = document.querySelector('.page-loader');
            if (loader) {
                loader.style.display = 'none';
                loader.classList.add('loader-hidden');
            }
            setTimeout(closeWaitModal, 1800);
        });
    });
});

// ==========================================
// 3. زر الصعود للأعلى (زر السحاب)
// ==========================================
window.onscroll = function () {
    const mybutton = document.getElementById("myBtn");
    if (!mybutton) return;
    if (document.body.scrollTop > 5 || document.documentElement.scrollTop > 5) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
};

function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

// ==========================================
// 4. التحكم بالمظهر (الوضع الليلي والنهاري)
// ==========================================
function toggleThemeSwitch(checkbox) {
    if (checkbox.checked) {
        setLight();
    } else {
        setNight();
    }
}

function setNight() {
    const nightMood = document.getElementById("nightMood");
    const lightMood = document.getElementById("lightMood");
    const toggleSwitch = document.getElementById("themeToggleSwitch");
    const body = document.body;

    if (nightMood) nightMood.style.display = "none";
    if (lightMood) lightMood.style.display = "block";
    if (toggleSwitch) toggleSwitch.checked = false;

    if (body) {
        body.classList.remove("light-theme");
        body.style.color = "#fff";
        body.style.background = "#353535";
    }
    saveStorage("theme", "night");
}

function setLight() {
    const nightMood = document.getElementById("nightMood");
    const lightMood = document.getElementById("lightMood");
    const toggleSwitch = document.getElementById("themeToggleSwitch");
    const body = document.body;

    if (nightMood) nightMood.style.display = "block";
    if (lightMood) lightMood.style.display = "none";
    if (toggleSwitch) toggleSwitch.checked = true;

    if (body) {
        body.classList.add("light-theme");
        body.style.color = "#2b2b2b";
        body.style.background = "#f4f5f7";
    }
    saveStorage("theme", "light");
}

document.addEventListener("DOMContentLoaded", function () {
    const themeValue = readStorage("theme");
    if (themeValue === "night") {
        setNight();
    } else {
        setLight();
    }
});

// ==========================================
// 5. إدارة الصلاحيات والمظهر عند تحميل الصفحة
// ==========================================
function toggleAdminElements(displayStyle) {
    const isGuest = (displayStyle === "none");

    for (let count = 1; count <= 27; count++) {
        const elementId = "x".repeat(count);
        const el = document.getElementById(elementId);
        if (!el) continue;

        el.style.display = "block";

        if (isGuest) {
            el.classList.add("members-only-locked");

            const targetLabel = el.querySelector(":scope > summary") || el.querySelector(":scope > a") || el;
            if (targetLabel && !targetLabel.querySelector(".member-badge")) {
                const badge = document.createElement("span");
                badge.className = "member-badge";
                badge.textContent = "للأعضاء";
                targetLabel.appendChild(badge);
            }
        } else {
            el.classList.remove("members-only-locked");
            const badge = el.querySelector(".member-badge");
            if (badge) badge.remove();
        }
    }
}

window.addEventListener("load", function () {
    const themeValue = readStorage("theme");
    if (themeValue === "night") {
        setNight();
    } else {
        setLight();
    }

    const spcUsrValue = readStorage("loginUsr");
    const lockUntil = parseInt(readStorage("loginLockUntil") || "0", 10);
    const CtlLog = document.getElementById("CtlLog");
    const CtlLog2 = document.getElementById("CtlLog2");

    if (lockUntil > Date.now()) {
        toggleAdminElements("none");
        if (CtlLog && CtlLog2) {
            CtlLog.style.display = "none";
            CtlLog2.style.display = "block";
            updateLockMessage(lockUntil, CtlLog2);
        }
        return;
    } else if (lockUntil !== 0 && lockUntil <= Date.now()) {
        try {
            localStorage.removeItem("loginLockUntil");
            localStorage.removeItem("loginAttemptsCount");
            localStorage.removeItem("loginUsr");
        } catch (e) {}
        setCookie("loginLockUntil", "", -1);
        setCookie("loginAttemptsCount", "", -1);
        setCookie("loginUsr", "", -1);
    }

    if (spcUsrValue === "adminMohammadOdayNeen" && CtlLog) {
        window.location.href = "main.html";
        return;
    }

    if (spcUsrValue === "adminMohammadOdayNeen") {
        toggleAdminElements("block");
    } else {
        toggleAdminElements("none");
    }
});
// ==========================================
// 6. دوال تسجيل الدخول، الحظر الأسبوعي، الخروج، وإنشاء الحساب
// ==========================================
let loginAttempts = parseInt(readStorage("loginAttemptsCount") || "0", 10);
let lockCountdownInterval = null;

function updateLockMessage(lockUntil, container) {
    if (!container) return;

    const targetBox = container.querySelector(".alert") || container;
    let timeNote = targetBox.querySelector(".lock-timer-note");

    if (!timeNote) {
        timeNote = document.createElement("div");
        timeNote.className = "lock-timer-note mt-2 fw-bold text-center";
        timeNote.style.color = "#ff4d5e";
        timeNote.style.fontSize = "20px";
        timeNote.style.direction = "ltr";
        timeNote.style.textAlign = "center";
        timeNote.style.width = "100%";
        targetBox.appendChild(timeNote);
    }

    const renderTime = () => {
        const remainingMs = lockUntil - Date.now();
        if (remainingMs <= 0) {
            if (lockCountdownInterval) clearInterval(lockCountdownInterval);
            timeNote.textContent = "00:00:00";
            try {
                localStorage.removeItem("loginLockUntil");
                localStorage.removeItem("loginAttemptsCount");
                localStorage.removeItem("loginUsr");
            } catch (e) {}
            setCookie("loginLockUntil", "", -1);
            setCookie("loginAttemptsCount", "", -1);
            setCookie("loginUsr", "", -1);
            window.location.reload();
            return;
        }

        const totalHours = Math.floor(remainingMs / (1000 * 60 * 60));
        const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((remainingMs % (1000 * 60)) / 1000);

        const hh = String(totalHours).padStart(2, "0");
        const mm = String(minutes).padStart(2, "0");
        const ss = String(seconds).padStart(2, "0");

        timeNote.textContent = `${hh}:${mm}:${ss}`;
    };

    renderTime();
    if (lockCountdownInterval) clearInterval(lockCountdownInterval);
    lockCountdownInterval = setInterval(renderTime, 1000);
}

function togglePassword(inputId, btn) {
    const input = document.getElementById(inputId);
    const icon = btn ? btn.querySelector("i") : null;
    if (!input) return;

    if (input.type === "password") {
        input.type = "text";
        if (icon) {
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");
        }
    } else {
        input.type = "password";
        if (icon) {
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");
        }
    }
}

function getLogin() {
    const pwd = document.getElementById("pwd");
    const usr = document.getElementById("usr");
    const errorMSG = document.getElementById("errorMSG");
    const CtlLog = document.getElementById("CtlLog");
    const CtlLog2 = document.getElementById("CtlLog2");

    if (!pwd || !usr) return;

    const lockUntil = parseInt(readStorage("loginLockUntil") || "0", 10);
    if (lockUntil > Date.now()) {
        if (CtlLog) CtlLog.style.display = "none";
        if (CtlLog2) {
            CtlLog2.style.display = "block";
            updateLockMessage(lockUntil, CtlLog2);
        }
        return;
    }

    const cleanUser = usr.value.trim().toLowerCase();
    const cleanPass = pwd.value.trim();

    if (cleanPass === "MhOdayNeen@2026" && cleanUser === "@admin") {
        loginAttempts = 0;
        try {
            localStorage.removeItem("loginAttemptsCount");
            localStorage.removeItem("loginLockUntil");
        } catch (e) {}
        setCookie("loginAttemptsCount", "", -1);
        setCookie("loginLockUntil", "", -1);

        saveStorage("loginUsr", "adminMohammadOdayNeen");
        window.location.href = "main.html";
    } else {
        loginAttempts++;
        saveStorage("loginAttemptsCount", loginAttempts);
        const remainingAttempts = 3 - loginAttempts;

        if (loginAttempts >= 3) {
            const oneWeekMs = 7 * 24 * 60 * 60 * 1000;
            const expiryTimestamp = Date.now() + oneWeekMs;

            saveStorage("loginUsr", "err");
            saveStorage("loginLockUntil", expiryTimestamp);

            if (CtlLog) CtlLog.style.display = "none";
            if (CtlLog2) {
                CtlLog2.style.display = "block";
                updateLockMessage(expiryTimestamp, CtlLog2);
            }
        } else if (errorMSG) {
            errorMSG.innerHTML = `<div class="alert alert-danger mt-2" role="alert">اسم المستخدم أو كلمة المرور غير صحيحة. (المتبقي: ${remainingAttempts} محاولات)</div>`;
            const alertBox = errorMSG.querySelector('.alert');

            setTimeout(() => {
                if (alertBox) alertBox.classList.add('alert-fade-out');
            }, 2500);

            setTimeout(() => {
                errorMSG.innerHTML = "";
            }, 3150);
        }
    }
}

function gestUser() {
    saveStorage("loginUsr", "randome");
    window.location.href = "main.html";
}


function confirmLogoutAction() {
    clearAllCookies();
    window.location.href = "index.html";
}

function showLogoutConfirmModal() {
    let overlay = document.getElementById("customLogoutModal");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "customLogoutModal";
        overlay.className = "logout-modal-overlay";
        overlay.innerHTML = `
            <div class="logout-modal-box" role="dialog" aria-modal="true">
                <div class="logout-modal-icon">
                    <i class="fa-solid fa-right-from-bracket"></i>
                </div>
                <h5 class="logout-modal-title">هل تريد تسجيل الخروج؟</h5>
                <div class="logout-modal-actions">
                    <button type="button" id="confirmLogoutBtn" class="logout-btn-confirm">متابعة</button>
                    <button type="button" id="cancelLogoutBtn" class="logout-btn-cancel">إلغاء</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById("confirmLogoutBtn").addEventListener("click", confirmLogoutAction);

        document.getElementById("cancelLogoutBtn").addEventListener("click", () => {
            overlay.classList.remove("show");
        });

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                overlay.classList.remove("show");
            }
        });
    }

    requestAnimationFrame(() => {
        overlay.classList.add("show");
    });
}

function getOut() {
    showLogoutConfirmModal();
}

function logOff() {
    showLogoutConfirmModal();
}

function confirmCancelSignupAction() {
    window.location.href = "index.html";
}

function getCancel() {
    let overlay = document.getElementById("customCancelSignupModal");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "customCancelSignupModal";
        overlay.className = "logout-modal-overlay";
        overlay.innerHTML = `
            <div class="logout-modal-box" role="dialog" aria-modal="true">
                <div class="logout-modal-icon">
                    <i class="fa-solid fa-circle-exclamation"></i>
                </div>
                <h5 class="logout-modal-title">هل تريد إلغاء طلب الإرسال؟</h5>
                <div class="logout-modal-actions">
                    <button type="button" id="confirmCancelSignupBtn" class="logout-btn-confirm">متابعة</button>
                    <button type="button" id="dismissCancelSignupBtn" class="logout-btn-cancel">إلغاء</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById("confirmCancelSignupBtn").addEventListener("click", confirmCancelSignupAction);

        document.getElementById("dismissCancelSignupBtn").addEventListener("click", () => {
            overlay.classList.remove("show");
        });

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                overlay.classList.remove("show");
            }
        });
    }

    requestAnimationFrame(() => {
        overlay.classList.add("show");
    });
}

function getSignUp() {
    const getname = document.getElementById("getfullname");
    const getbirth = document.getElementById("birth");
    const getsertifcat = document.getElementById("sertifcat");
    const getphone = document.getElementById("phoneNumber");
    const getmail = document.getElementById("mailUsr");
    const agreeCheck = document.getElementById("agreeTermsCheck");
    const errorMSG = document.getElementById("errorMSG");

    if (!getname || !getbirth || !getsertifcat || !getphone || !getmail) return;

    const u1 = getname.value.trim();
    const u2 = getbirth.value.trim();
    const u3 = getsertifcat.value.trim();
    const u4 = getphone.value.trim();
    const u5 = getmail.value.trim();

    if (u1 === "" || u2 === "" || u3 === "" || u4 === "" || u5 === "") {
        saveStorage("loginFeild", "x");
        if (errorMSG) {
            errorMSG.innerHTML = `<div class="alert alert-danger mt-2" role="alert">من فضلك قم بملء جميع الحقول المطلوبة.</div>`;
            const alertBox = errorMSG.querySelector('.alert');
            setTimeout(() => {
                if (alertBox) alertBox.classList.add('alert-fade-out');
            }, 3000);
            setTimeout(() => {
                errorMSG.innerHTML = "";
            }, 3650);
        }
        return;
    }

    if (agreeCheck && !agreeCheck.checked) {
        if (errorMSG) {
            errorMSG.innerHTML = `<div class="alert alert-danger mt-2" role="alert">يرجى الموافقة وتحديد مربع صحة المعلومات المكتوبة قبل الإرسال.</div>`;
            const alertBox = errorMSG.querySelector('.alert');
            setTimeout(() => {
                if (alertBox) alertBox.classList.add('alert-fade-out');
            }, 3000);
            setTimeout(() => {
                errorMSG.innerHTML = "";
            }, 3650);
        }
        return;
    }

    // ضع بريدك الإلكتروني على Gmail هنا
    const adminEmail = "encyclopedia.fineart@gmail.com";
    const subject = encodeURIComponent(`طلب انتساب جديد - موسوعة الفن التشكيلي (${u1})`);
    const body = encodeURIComponent(
        `مرحباً أستاذ محمد عدي نين، أود أن أتقدم بطلب تسجيل في منصة - موسوعة الفن التشكيلي - وفق البيانات التالية:\n\n` +
        `الاسم الكامل:\n${u1}\n\n` +
        `المواليد:\n${u2}\n\n` +
        `التحصيل العلمي:\n${u3}\n\n` +
        `رقم الهاتف:\n${u4}\n\n` +
        `البريد الإلكتروني:\n${u5}`
    );

    // يفتح تطبيق Gmail على الجوال أو برنامج البريد الافتراضي على الحاسوب
    window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${body}`;
}


// ==========================================
// 7. نسخ رابط المحفظة والحماية الأساسية
// ==========================================
function copyLinkWallet() {
    const copyText = document.getElementById("walletID");
    const copiedID = document.getElementById("copiedID");
    if (!copyText) return;

    copyText.select();
    copyText.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(copyText.value);

    if (copiedID) {
        copiedID.innerHTML = `<button type="button" class="btn btn-secondary">تم نسخ رابط المحفظة</button>`;
    }
}

document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

document.onkeydown = function (e) {
    if (e.keyCode === 123) return false; // F12
    if (e.ctrlKey && e.shiftKey && ["I", "C", "J"].includes(String.fromCharCode(e.keyCode))) return false;
    if (e.ctrlKey && ["U", "S"].includes(String.fromCharCode(e.keyCode))) return false;
};

// ==========================================
// 8. إغلاق مودال الانتظار (#exampleModal2) تلقائياً بعد بدء التحميل
// ==========================================
function closeWaitModal() {
    const waitModalEl = document.getElementById("exampleModal2");
    if (!waitModalEl) return;

    if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
        const modalInstance = bootstrap.Modal.getInstance(waitModalEl) || new bootstrap.Modal(waitModalEl);
        modalInstance.hide();
    } else {
        waitModalEl.classList.remove("show");
        waitModalEl.style.display = "none";
        document.body.classList.remove("modal-open");
        document.querySelectorAll(".modal-backdrop").forEach(el => el.remove());
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const waitModalEl = document.getElementById("exampleModal2");
    if (waitModalEl) {
        waitModalEl.addEventListener("shown.bs.modal", function () {
            setTimeout(closeWaitModal, 1800);
        });
    }
});

window.addEventListener("pageshow", closeWaitModal);

// ==========================================
// 9. نظام البحث الشامل والانتقال الآني للكتب والأقسام (مع حماية الصلاحيات)
// ==========================================
function normalizeArabicText(text) {
    if (!text) return "";
    return text
        .toLowerCase()
        .replace(/[\u064B-\u065F]/g, "")
        .replace(/[أإآ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/\s+/g, " ")
        .trim();
}

function isStrictlyAllowedForGuest(item) {
    const fullText = normalizeArabicText(`${item.title || ""} ${item.section || ""} ${item.url || ""}`);

    const forbiddenKeywords = [
        "ابحاث", "بحث", "دراسات", "دراسه", "محاضرات", "محاضره",
        "research", "stud", "lecture", "paper", "thesis"
    ];
    if (forbiddenKeywords.some(word => fullText.includes(word))) {
        return false;
    }

    const allowedKeywords = [
        "كتب", "كتاب", "متفرقات", "مجلات", "مجله", "مقالات", "مقال",
        "book", "misc", "magazine", "article"
    ];
    return allowedKeywords.some(word => fullText.includes(word));
}

function collectMenuSections() {
    const items = [];
    const seenUrls = new Set();

    const menuLinks = document.querySelectorAll(".ListManu a[href], .ulMainManue a[href], .detailsMainList a[href], .offcanvas-body a[href]");

    menuLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (!href || href === "#" || href.startsWith("javascript:") || href.includes("index.html")) return;

        const isRestrictedByDom = Boolean(
            link.closest('[id^="x"]') ||
            link.closest('.members-only-locked') ||
            link.id.startsWith("x")
        );

        const pathParts = [];
        let parentDetails = link.closest("details");
        while (parentDetails) {
            const summary = parentDetails.querySelector(":scope > summary");
            if (summary) {
                const cleanSummary = summary.textContent.replace("للأعضاء", "").trim();
                if (cleanSummary) pathParts.unshift(cleanSummary);
            }
            parentDetails = parentDetails.parentElement ? parentDetails.parentElement.closest("details") : null;
        }

        const linkTitle = link.textContent.replace("للأعضاء", "").trim();
        const fullTitle = pathParts.length > 0 ? `${pathParts.join(" - ")} (${linkTitle})` : linkTitle;
        const uniqueKey = `${fullTitle}|${href}`;

        if (!seenUrls.has(uniqueKey) && linkTitle) {
            seenUrls.add(uniqueKey);
            const candidate = {
                title: fullTitle,
                section: pathParts.length > 0 ? `قسم: ${pathParts[0]}` : "القائمة الرئيسية",
                url: href,
                isBookFile: false
            };
            candidate.guestAllowed = !isRestrictedByDom && isStrictlyAllowedForGuest(candidate);
            items.push(candidate);
        }
    });

    return items;
}
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("encyclopediaSearchInput");
    const resultsBox = document.getElementById("encyclopediaSearchResults");
    const clearBtn = document.getElementById("clearSearchBtn");
    const scopeBadge = document.getElementById("searchScopeBadge");

    const isAdminMember = (readStorage("loginUsr") === "adminMohammadOdayNeen");

    if (!isAdminMember && !window.location.pathname.endsWith("index.html") && !window.location.pathname.endsWith("main.html")) {
        const pageHeader = document.querySelector(".headerCatygoryName");
        const pageTitleText = pageHeader ? pageHeader.textContent : "";
        const currentPageObj = { title: document.title, section: pageTitleText, url: window.location.href };

        if (pageHeader && !isStrictlyAllowedForGuest(currentPageObj)) {
            window.location.href = "main.html";
            return;
        }
    }

    const urlParams = new URLSearchParams(window.location.search);
    const highlightQuery = urlParams.get("find");
    if (highlightQuery) {
        const normTarget = normalizeArabicText(highlightQuery);
        const rows = document.querySelectorAll("table tbody tr");
        for (const row of rows) {
            if (normalizeArabicText(row.textContent).includes(normTarget)) {
                row.scrollIntoView({ behavior: "smooth", block: "center" });
                row.style.outline = "2px solid #e6c88a";
                row.style.backgroundColor = "rgba(230, 200, 138, 0.18)";
                break;
            }
        }
    }

    if (!searchInput || !resultsBox) return;

    setTimeout(() => {
        const booksFromIndex = (window.encyclopediaFullIndex || []).map(item => ({
            ...item,
            guestAllowed: isStrictlyAllowedForGuest(item),
            isBookFile: true
        }));
        const menuSections = collectMenuSections();
        const combinedDatabase = [...booksFromIndex, ...menuSections];

        const allowedItems = combinedDatabase.filter(item => isAdminMember || item.guestAllowed === true);

        if (scopeBadge) {
            if (isAdminMember) {
                scopeBadge.innerHTML = `<i class="fa-solid fa-unlock"></i> البحث الشامل: جميع الكتب والأقسام (${allowedItems.length})`;
                searchInput.placeholder = "ابحث باسم أي كتاب، بحث، دراسة، أو قسم...";
            } else {
                scopeBadge.innerHTML = `<i class="fa-solid fa-lock"></i> البحث للزوار: الكتب والمتفرقات فقط (${allowedItems.length})`;
                searchInput.placeholder = "ابحث باسم أي كتاب أو مجلة أو مقال...";
            }
        }

        searchInput.addEventListener("input", function () {
            const rawQuery = this.value.trim();
            const normalizedQuery = normalizeArabicText(rawQuery);

            if (clearBtn) {
                clearBtn.style.display = rawQuery.length > 0 ? "flex" : "none";
            }

            if (normalizedQuery.length === 0) {
                resultsBox.style.display = "none";
                resultsBox.innerHTML = "";
                return;
            }

            const matched = allowedItems.filter(item => {
                if (!isAdminMember && !isStrictlyAllowedForGuest(item)) return false;

                const normTitle = normalizeArabicText(item.title);
                const normSection = normalizeArabicText(item.section);
                return normTitle.includes(normalizedQuery) || normSection.includes(normalizedQuery);
            });

            renderInstantResults(matched, isAdminMember);
        });

        searchInput.addEventListener("focus", function () {
            if (this.value.trim().length > 0) {
                resultsBox.style.display = "block";
            }
        });
    }, 120);

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            searchInput.value = "";
            clearBtn.style.display = "none";
            resultsBox.style.display = "none";
            resultsBox.innerHTML = "";
            searchInput.focus();
        });
    }

    document.addEventListener("click", function (e) {
        if (!e.target.closest(".encyclopedia-search-container")) {
            resultsBox.style.display = "none";
        }
    });
});

function renderInstantResults(results, isAdminMember) {
    const resultsBox = document.getElementById("encyclopediaSearchResults");
    if (!resultsBox) return;

    resultsBox.style.display = "block";

    if (results.length === 0) {
        const guestHint = !isAdminMember
            ? `<small class="d-block mt-1 opacity-75">هذا القسم أو الملف متاح للأعضاء المسجلين فقط. البحث للزوار يقتصر على الكتب والمتفرقات.</small>`
            : "";
        resultsBox.innerHTML = `
            <div class="search-empty-state">
                <i class="fa-solid fa-shield-halved"></i>
                <span>لا توجد نتائج متاحة ضمن صلاحياتك</span>
                ${guestHint}
            </div>
        `;
        return;
    }

    resultsBox.innerHTML = results.map(item => {
        const targetUrl = item.isBookFile ? `${item.url}?find=${encodeURIComponent(item.title)}` : item.url;
        const iconClass = item.isBookFile ? "fa-book" : "fa-folder-open";
        return `
            <a href="${targetUrl}" class="search-result-item">
                <div class="search-result-title">
                    <i class="fa-solid ${iconClass}"></i>
                    <span>${item.title}</span>
                </div>
                <span class="search-result-section">${item.section} — اضغط للانتقال الآني</span>
            </a>
        `;
    }).join("");
}
// ==========================================
// 10. حساب وعرض إحصائيات المكتبة وتاريخ التحديث تلقائياً
// ==========================================
function animateStatCounter(element, targetValue) {
    if (!element) return;
    if (targetValue <= 0) {
        element.textContent = "0";
        return;
    }

    const duration = 800;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentVal = Math.floor(progress * targetValue);
        element.textContent = currentVal;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = targetValue;
        }
    }

    requestAnimationFrame(update);
}

function refreshUpdateBadgesAndStats() {
    // 1. تحديث شارة التاريخ
    const lastDate = window.encyclopediaLastUpdate || "2026 / 12 / 05";
    document.querySelectorAll("#lastUpdateDate, .last-update-badge").forEach(el => {
        el.innerHTML = `<i class="fa-regular fa-calendar-check"></i> آخر تحديث: <b dir="ltr">${lastDate}</b>`;
    });

    // 2. حساب أعداد الملفات من search-index.js
    const allFiles = window.encyclopediaFullIndex || [];

    let booksCount = 0;
    let researchCount = 0;
    let studiesCount = 0;
    let lecturesCount = 0;
    let miscCount = 0;

    allFiles.forEach(item => {
        const info = normalizeArabicText(`${item.section} ${item.url}`);

        if (info.includes("ابحاث") || info.includes("research")) {
            researchCount++;
        } else if (info.includes("دراسات") || info.includes("stud")) {
            studiesCount++;
        } else if (info.includes("محاضرات") || info.includes("lecture")) {
            lecturesCount++;
        } else if (info.includes("متفرقات") || info.includes("مجلات") || info.includes("مقالات") || info.includes("magazine") || info.includes("article")) {
            miscCount++;
        } else if (info.includes("كتب") || info.includes("book")) {
            booksCount++;
        }
    });

    const totalCount = booksCount + researchCount + studiesCount + lecturesCount + miscCount;

    animateStatCounter(document.getElementById("statBooksCount"), booksCount);
    animateStatCounter(document.getElementById("statResearchCount"), researchCount);
    animateStatCounter(document.getElementById("statStudiesCount"), studiesCount);
    animateStatCounter(document.getElementById("statLecturesCount"), lecturesCount);
    animateStatCounter(document.getElementById("statMiscCount"), miscCount);
    animateStatCounter(document.getElementById("statTotalCount"), totalCount);
}


// 2. ربط أزرار الشريط السريع (QR - الإحصائيات - تحميل التطبيق)
document.addEventListener("DOMContentLoaded", function () {
    refreshUpdateBadgesAndStats();

    const qrBtn = document.getElementById("qrShareBtn");
    const statsBtn = document.getElementById("openStatsModalBtn");
    const appBtn = document.getElementById("openAppModalBtn");

    const statsModal = document.getElementById("customStatsModal");
    const appModal = document.getElementById("customAppModal");

    // زر الباركود
    if (qrBtn) {
        qrBtn.addEventListener("click", function (e) {
            e.preventDefault();
            openQrShareModal();
        });
    }

    // زر إحصائيات الموسوعة
    if (statsBtn && statsModal) {
        statsBtn.addEventListener("click", function (e) {
            e.preventDefault();
            refreshUpdateBadgesAndStats(); // <-- تُستدعى هنا عند الضغط على الزر
            statsModal.classList.add("show");
        });
    }

    // زر تحميل التطبيق
    if (appBtn && appModal) {
        appBtn.addEventListener("click", function (e) {
            e.preventDefault();
            appModal.classList.add("show");
        });
    }

    // إغلاق النوافذ عند الضغط على زر "إغلاق" أو خارج الصندوق
    document.querySelectorAll(".close-custom-modal").forEach(btn => {
        btn.addEventListener("click", function () {
            const overlay = this.closest(".welcome-modal-overlay");
            if (overlay) overlay.classList.remove("show");
        });
    });

    [statsModal, appModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.classList.remove("show");
            }
        });
    });
});

// ==========================================
// 11. إضافة أيقونات بطاقة الإحصائيات تلقائياً لعناصر القائمة الرئيسية
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const menuItems = document.querySelectorAll(".offcanvas-body summary, .offcanvas-body .editH6, .ListManu summary");

    menuItems.forEach(item => {
        if (item.querySelector(".menu-stat-icon")) return;

        const rawText = item.textContent.replace("للأعضاء", "").trim();
        const normText = normalizeArabicText(rawText);

        let iconClass = "";

        if (normText === "كتب") {
            iconClass = "fa-solid fa-book";
        } else if (normText === "ابحاث") {
            iconClass = "fa-solid fa-microscope";
        } else if (normText === "دراسات") {
            iconClass = "fa-solid fa-file-lines";
        } else if (normText === "محاضرات") {
            iconClass = "fa-solid fa-chalkboard-user";
        } else if (normText === "مجلات" || normText === "مقالات" || normText === "متفرقات") {
            iconClass = "fa-solid fa-newspaper";
        } else if (normText.includes("الارشيف النظري")) {
            iconClass = "fa-solid fa-landmark";
        } else if (normText === "الاختصاصات") {
            iconClass = "fa-solid fa-layer-group";
        } else if (normText === "التقانات") {
            iconClass = "fa-solid fa-compass-drafting";
        } else if (normText === "الفكر") {
            iconClass = "fa-solid fa-brain";
        } else if (normText.includes("الرسم")) {
            iconClass = "fa-solid fa-palette";
        } else if (normText.includes("الحفر")) {
            iconClass = "fa-solid fa-stamp";
        } else if (normText.includes("النحت")) {
            iconClass = "fa-solid fa-monument";
        } else if (normText.includes("التشريح")) {
            iconClass = "fa-solid fa-child-reaching";
        } else if (normText.includes("اللون")) {
            iconClass = "fa-solid fa-droplet";
        } else if (normText.includes("ترميم")) {
            iconClass = "fa-solid fa-screwdriver-wrench";
        } else if (normText.includes("التصميم")) {
            iconClass = "fa-solid fa-pen-ruler";
        } else if (normText.includes("الفلسفه")) {
            iconClass = "fa-solid fa-scale-balanced";
        } else if (normText.includes("التاريخ")) {
            iconClass = "fa-solid fa-hourglass-half";
        }

        if (iconClass) {
            const badge = item.querySelector(".member-badge");
            if (badge) badge.remove();

            const cleanLabel = item.textContent.trim();
            item.innerHTML = `
                <span class="menu-label-group">
                    <span class="menu-stat-icon"><i class="${iconClass}"></i></span>
                    <span>${cleanLabel}</span>
                </span>
            `;

            if (badge) item.appendChild(badge);
        }
    });
});

// ==========================================
// 12. نافذة الترحيب التلقائية في الصفحة الرئيسية (بعد 5 ثوانٍ)
// ==========================================
function initWelcomePopup() {
    const isMainPage = window.location.pathname.endsWith("main.html") || document.getElementById("statBooksCount") !== null;
    if (!isMainPage) return;

    if (readStorage("hideWelcomePopupForever") === "true") return;

    setTimeout(() => {
        const overlay = document.createElement("div");
        overlay.id = "customWelcomeModal";
        overlay.className = "welcome-modal-overlay";
        overlay.innerHTML = `
            <div class="welcome-modal-box" role="dialog" aria-modal="true">
                <div class="welcome-modal-icon">
                    <i class="fa-solid fa-palette"></i>
                </div>
                <h4 class="welcome-modal-title">أهلاً بك في موسوعة الفن التشكيلي</h4>
                <p class="welcome-modal-text">
                    يسعدنا انضمامك وتصفحك لأقسام المكتبة الرقمية، ونتمنى لك رحلة معرفية ممتعة ومثمرة.
                </p>
                <div class="welcome-fb-note">
                    <i class="fa-brands fa-facebook fa-lg"></i>
                    <span>لا تنسَ متابعة صفحتنا على الفيسبوك ليصلك كل جديد!</span>
                </div>

                <label class="welcome-dont-show-label" for="dontShowWelcomeAgain">
                    <input type="checkbox" id="dontShowWelcomeAgain">
                    <span>عدم إظهار هذه النافذة مرة أخرى</span>
                </label>

                <div class="welcome-modal-actions">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="welcome-fb-btn">
                        <i class="fa-brands fa-facebook-f"></i>
                        <span>متابعة الصفحة على فيسبوك</span>
                    </a>
                    <button type="button" id="welcomeOkBtn" class="welcome-ok-btn">
                        موافق
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        requestAnimationFrame(() => {
            overlay.classList.add("show");
        });

        const okBtn = document.getElementById("welcomeOkBtn");
        const dontShowCheckbox = document.getElementById("dontShowWelcomeAgain");

        okBtn.addEventListener("click", () => {
            if (dontShowCheckbox && dontShowCheckbox.checked) {
                saveStorage("hideWelcomePopupForever", "true");
            }
            overlay.classList.remove("show");
            setTimeout(() => overlay.remove(), 300);
        });
    }, 5000);
}

window.addEventListener("load", initWelcomePopup);
// ==========================================
// نافذة المساعدة في صفحة تسجيل الدخول
// ==========================================
function showLoginHelpModal() {
    let overlay = document.getElementById("customLoginHelpModal");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "customLoginHelpModal";
        overlay.className = "welcome-modal-overlay";
        overlay.innerHTML = `
            <div class="welcome-modal-box help-modal-box" role="dialog" aria-modal="true">
                <div class="welcome-modal-icon">
                    <i class="fa-solid fa-circle-info"></i>
                </div>
                <h4 class="welcome-modal-title">خيارات الدخول إلى الموسوعة</h4>
                <p class="welcome-modal-text">
                    أنت أمام خيارين لتصفح محتويات <strong>موسوعة الفن التشكيلي</strong>:
                </p>

                <div class="help-options-list">
                    <div class="help-option-card">
                        <div class="help-opt-icon"><i class="fa-solid fa-crown"></i></div>
                        <div class="help-opt-text">
                            <strong>1. الانتساب (عضوية كاملة):</strong>
                            <span>يتيح لك إنشاء حساب والانتساب للمنصة الوصول الشامل إلى كافة الكتب، الأبحاث، الدراسات، والمحاضرات دون قيود.</span>
                        </div>
                    </div>

                    <div class="help-option-card">
                        <div class="help-opt-icon"><i class="fa-solid fa-eye"></i></div>
                        <div class="help-opt-text">
                            <strong>2. المتابعة كزائر (صلاحيات محدودة):</strong>
                            <span>يمكنك الدخول مباشرة دون حساب لتصفح قسم الكتب والمتفرقات فقط، بينما تبقى الأقسام التخصصية مقتصرة على الأعضاء.</span>
                        </div>
                    </div>
                </div>

                <div class="welcome-modal-actions mt-3">
                    <button type="button" id="closeLoginHelpBtn" class="welcome-ok-btn">
                        فهمت ذلك
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        document.getElementById("closeLoginHelpBtn").addEventListener("click", () => {
            overlay.classList.remove("show");
        });

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                overlay.classList.remove("show");
            }
        });
    }

    requestAnimationFrame(() => {
        overlay.classList.add("show");
    });
}
// ==========================================
// نافذة مشاركة التطبيق عبر الباركود (تعمل بضغطة واحدة)
// ==========================================
function openQrShareModal() {
    let overlay = document.getElementById("customQrShareModal");

    if (!overlay) {
        const appUrl = encodeURIComponent("https://github.io");
        const qrImageUrl = `https://qrserver.com{appUrl}`;

        overlay = document.createElement("div");
        overlay.id = "customQrShareModal";
        overlay.className = "welcome-modal-overlay";
        overlay.innerHTML = `
            <div class="welcome-modal-box" role="dialog" aria-modal="true">
                <div class="welcome-modal-icon">
                    <i class="fa-solid fa-qrcode"></i>
                </div>
                <h4 class="welcome-modal-title">امسح الكود لمشاركة التطبيق</h4>
                <p class="welcome-modal-text">
                    وجّه كاميرا الهاتف نحو الرمز أدناه لفتح رابط <strong>موسوعة الفن التشكيلي</strong> ومشاركته بسهولة.
                </p>

                <div class="qr-code-frame">
                    <img src="icon/qr.png" alt="باركود مشاركة التطبيق" loading="eager">
                </div>

                <div class="welcome-modal-actions">
                    <button type="button" id="closeQrShareBtn" class="welcome-ok-btn">
                        إغلاق
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // إجبار المتصفح على تطبيق الحركة من الضغطة الأولى
        void overlay.offsetWidth;

        document.getElementById("closeQrShareBtn").addEventListener("click", () => {
            overlay.classList.remove("show");
        });

        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) {
                overlay.classList.remove("show");
            }
        });
    }

    overlay.classList.add("show");
}
// ==========================================
// ربط أزرار الشريط السريع (QR - الإحصائيات - تحميل التطبيق)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const qrBtn = document.getElementById("qrShareBtn");
    const statsBtn = document.getElementById("openStatsModalBtn");
    const appBtn = document.getElementById("openAppModalBtn");

    const statsModal = document.getElementById("customStatsModal");
    const appModal = document.getElementById("customAppModal");

    // 1. زر الباركود
    if (qrBtn) {
        qrBtn.addEventListener("click", function (e) {
            e.preventDefault();
            openQrShareModal();
        });
    }

    // 2. زر إحصائيات الموسوعة
    if (statsBtn && statsModal) {
        statsBtn.addEventListener("click", function (e) {
            e.preventDefault();
            statsModal.classList.add("show");
        });
    }

    // 3. زر تحميل التطبيق
    if (appBtn && appModal) {
        appBtn.addEventListener("click", function (e) {
            e.preventDefault();
            appModal.classList.add("show");
        });
    }

    // إغلاق النوافذ عند الضغط على زر "إغلاق" أو خارج الصندوق
    document.querySelectorAll(".close-custom-modal").forEach(btn => {
        btn.addEventListener("click", function () {
            const overlay = this.closest(".welcome-modal-overlay");
            if (overlay) overlay.classList.remove("show");
        });
    });

    [statsModal, appModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                modal.classList.remove("show");
            }
        });
    });
});
