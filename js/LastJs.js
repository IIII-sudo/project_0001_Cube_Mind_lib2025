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
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i];
        const eqPos = cookie.indexOf("=");
        const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();
        if (name) {
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
        }
    }
    try {
        localStorage.clear();
        sessionStorage.clear();
    } catch (e) {}
}

// ==========================================
// 2. شاشة تحميل الصفحة والانتظار عند التحميل (مع حماية ضد التجمد)
// ==========================================
function showPageLoader() {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.classList.remove('loader-hidden');
        loader.style.display = 'flex';
        loader.style.opacity = '1';
        loader.style.visibility = 'visible';
    }
}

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

// منع ظهور اللودر وإغلاق مودال الانتظار تلقائياً عند الضغط على زر التحميل
document.addEventListener("DOMContentLoaded", function () {
    const downloadTriggers = document.querySelectorAll('[data-bs-target="#exampleModal2"], .table .btn, .tableLink');
    downloadTriggers.forEach(btn => {
        btn.addEventListener('click', function () {
            // إبقاء اللودر مخفياً تماماً
            const loader = document.querySelector('.page-loader');
            if (loader) {
                loader.style.display = 'none';
                loader.classList.add('loader-hidden');
            }

            // إغلاق مودال "يرجى الإنتظار..." تلقائياً بعد بدء التحميل بـ 1.8 ثانية
            setTimeout(() => {
                const waitModalEl = document.getElementById("exampleModal2");
                if (waitModalEl && typeof bootstrap !== "undefined") {
                    const instance = bootstrap.Modal.getInstance(waitModalEl);
                    if (instance) instance.hide();
                }
            }, 1800);
        });
    });
});


window.addEventListener('load', () => setTimeout(hidePageLoader, 500));
setTimeout(hidePageLoader, 1500);

// إخفاء شاشة الانتظار تلقائياً عند العودة للصفحة بزر الرجوع في المتصفح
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

    // تفعيل شاشة الانتظار عند الضغط على أي زر تحميل وإغلاقها تلقائياً بعد بدء التنزيل
    const downloadButtons = document.querySelectorAll('.table .btn, .tableLink');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            showPageLoader();
            setTimeout(hidePageLoader, 1500);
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
// 4. التحكم بالموسيقى واستمرارها بين الصفحات والمجلدات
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

// ==========================================
// 5. إدارة الصلاحيات، الصوت، والمظهر عند تحميل الصفحة
// ==========================================
function toggleAdminElements(displayStyle) {
    for (let count = 1; count <= 27; count++) {
        const elementId = "x".repeat(count);
        const el = document.getElementById(elementId);
        if (el) {
            el.style.display = displayStyle;
        }
    }
}

window.addEventListener("load", function () {
    const setPause = document.getElementById("setPause");
    const setPlay = document.getElementById("setPlay");
    const audioBk = document.getElementById("audioBk");

    // 1. استعادة حالة الموسيقى وموضع التشغيل
    const musicValue = readStorage("musicState") || getCookie("audio");
    const savedTime = parseFloat(readStorage("audioCurrentTime") || getCookie("audioTime") || 0);

    if (audioBk) {
        audioBk.addEventListener("timeupdate", function () {
            if (!audioBk.paused) {
                saveStorage("audioCurrentTime", audioBk.currentTime);
            }
        });

        window.addEventListener("beforeunload", function () {
            saveStorage("audioCurrentTime", audioBk.currentTime);
            setCookie("audioTime", audioBk.currentTime, 360);
        });

        if (!isNaN(savedTime) && savedTime > 0) {
            audioBk.currentTime = savedTime;
        }

        if (musicValue === "play") {
            if (setPause) setPause.style.display = "none";
            if (setPlay) setPlay.style.display = "block";

            audioBk.play().catch(() => {
                const unlockAudio = () => {
                    if (readStorage("musicState") === "play") {
                        audioBk.play().catch(() => {});
                    }
                    ["click", "touchstart", "keydown", "scroll"].forEach(evt =>
                        document.removeEventListener(evt, unlockAudio)
                    );
                };
                ["click", "touchstart", "keydown", "scroll"].forEach(evt =>
                    document.addEventListener(evt, unlockAudio, { once: true })
                );
            });
        } else {
            if (setPause) setPause.style.display = "block";
            if (setPlay) setPlay.style.display = "none";
            audioBk.pause();
        }
    }

    // 2. استعادة حالة المظهر (الليلي #353535 هو الافتراضي)
    const themeValue = readStorage("theme");
    if (themeValue === "light") {
        setLight();
    } else {
        setNight();
    }

    // 3. التحقق من حالة تسجيل الدخول والصلاحيات
    const spcUsrValue = readStorage("loginUsr");
    const CtlLog = document.getElementById("CtlLog");
    const CtlLog2 = document.getElementById("CtlLog2");

    if (spcUsrValue === "adminMohammadOdayNeen" && CtlLog) {
        window.location.href = "main.html";
        return;
    }

    if (spcUsrValue === "err" && CtlLog && CtlLog2) {
        CtlLog.style.display = "none";
        CtlLog2.style.display = "block";
    }

    if (spcUsrValue === "adminMohammadOdayNeen") {
        toggleAdminElements("block");
    } else {
        toggleAdminElements("none");
    }
});
// ==========================================
// 6. دوال تسجيل الدخول، الخروج، إظهار كلمة المرور، وإنشاء الحساب
// ==========================================
let loginAttempts = 0;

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

    const cleanUser = usr.value.trim().toLowerCase();
    const cleanPass = pwd.value.trim();

    if (cleanPass === "MhOdayNeen@2026" && cleanUser === "@admin") {
        saveStorage("loginUsr", "adminMohammadOdayNeen");
        window.location.href = "main.html";
    } else {
        loginAttempts++;
        if (errorMSG) {
            errorMSG.innerHTML = `<div class="alert alert-danger mt-2" role="alert">اسم المستخدم أو كلمة المرور غير صحيحة.</div>`;
            const alertBox = errorMSG.querySelector('.alert');

            setTimeout(() => {
                if (alertBox) alertBox.classList.add('alert-fade-out');
            }, 2500);

            setTimeout(() => {
                errorMSG.innerHTML = "";
            }, 3150);
        }

        if (loginAttempts >= 3) {
            saveStorage("loginUsr", "err");
            if (CtlLog) CtlLog.style.display = "none";
            if (CtlLog2) CtlLog2.style.display = "block";
        }
    }
}

function gestUser() {
    saveStorage("loginUsr", "randome");
    window.location.href = "main.html";
}
function getCancel() {
    window.location.href = "index.html";
}
function getOut() {
    clearAllCookies();
    window.location.href = "index.html";
}

function logOff() {
    clearAllCookies();
    window.location.href = "index.html";
}

function getSignUp() {
    const getname = document.getElementById("getfullname");
    const getbirth = document.getElementById("birth");
    const getsertifcat = document.getElementById("sertifcat");
    const getphone = document.getElementById("phoneNumber");
    const getmail = document.getElementById("mailUsr");
    const errorMSG = document.getElementById("errorMSG");

    if (!getname || !getbirth || !getsertifcat || !getphone || !getmail) return;

    const u1 = getname.value.trim();
    const u2 = getbirth.value.trim();
    const u3 = getsertifcat.value.trim();
    const u4 = getphone.value.trim();
    const u5 = getmail.value.trim();

    if (u1 !== "" && u2 !== "" && u3 !== "" && u4 !== "" && u5 !== "") {
        const msg = `مرحباً أستاذ محمد عدي نين، أود أن أتقدم بطلب تسجيل في منصة - موسوعة الفن التشكيلي - وفق البيانات:%0a%0aالاسم الكامل:%0a${u1}%0a%0aالمواليد:%0a${u2}%0a%0aالتحصيل العلمي:%0a${u3}%0a%0aرقم الهاتف:%0a${u4}%0a%0aالبريد الإلكتروني:%0a${u5}`;
        window.location.href = `https://wa.me{msg}`;
    } else {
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
    }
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

// إغلاق المودال فوراً إذا عاد المستخدم للصفحة بزر الرجوع
window.addEventListener("pageshow", closeWaitModal);
