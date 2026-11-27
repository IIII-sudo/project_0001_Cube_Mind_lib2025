// ==========================================
// 1. دوال إدارة ملفات تعريف الارتباط (Cookies)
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

// ==========================================
// 2. شاشة تحميل الصفحة وتحديث السنة
// ==========================================
$('html, body').css({
    'overflow': 'hidden',
    'height': '100%'
});

$(window).on('load', function () {
    setTimeout(function () {
        $('.page-loader').fadeOut('slow');
        $('html, body').css({
            'overflow': 'auto',
            'height': 'auto'
        });
    }, 1000);
});

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// 3. زر الصعود للأعلى (زر السحاب)
// ==========================================
const mybutton = document.getElementById("myBtn");

window.onscroll = function () {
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
// 4. التحكم بالموسيقى والمظهر (الليلي / النهاري)
// ==========================================
const setPause = document.getElementById("setPause");
const setPlay = document.getElementById("setPlay");
const audioBk = document.getElementById("audioBk");
const body = document.getElementById("body");
const nightMood = document.getElementById("nightMood");
const lightMood = document.getElementById("lightMood");

function setPlayBK() {
    if (setPause) setPause.style.display = "none";
    if (setPlay) setPlay.style.display = "block";
    if (audioBk) audioBk.play().catch(() => {}); // تجنب خطأ المتصفح عند منع التشغيل التلقائي
    setCookie("audio", "play", 360);
}

function setPauseBK() {
    if (setPause) setPause.style.display = "block";
    if (setPlay) setPlay.style.display = "none";
    if (audioBk) audioBk.pause();
    setCookie("audio", "pause", 360);
}

function setNight() {
    if (nightMood) nightMood.style.display = "none";
    if (lightMood) lightMood.style.display = "block";
    if (body) {
        body.style.color = "#fff";
        body.style.background = "#353535";
    }
    setCookie("theme", "night", 360);
}

function setLight() {
    if (nightMood) nightMood.style.display = "block";
    if (lightMood) lightMood.style.display = "none";
    if (body) {
        body.style.color = "#353535";
        body.style.background = "#fff";
    }
    setCookie("theme", "light", 360);
}

// ==========================================
// 5. إدارة صلاحيات العناصر عند تحميل الصفحة
// ==========================================
function toggleAdminElements(displayStyle) {
    // يمر على جميع العناصر من 'x' إلى 27 حرف 'x' دون تكرار الكود
    for (let count = 1; count <= 27; count++) {
        const elementId = "x".repeat(count);
        const el = document.getElementById(elementId);
        if (el) {
            el.style.display = displayStyle;
        }
    }
}

window.addEventListener("load", function () {
    // 1. استعادة حالة الموسيقى
    if (audioBk && setPause && setPlay) {
        const musicValue = getCookie("audio");
        if (musicValue === "play") {
            setPause.style.display = "none";
            setPlay.style.display = "block";
            audioBk.play().catch(() => {});
        } else {
            setPause.style.display = "block";
            setPlay.style.display = "none";
            audioBk.pause();
        }
    }

    // 2. استعادة حالة المظهر (الليلي أو النهاري)
    const themeValue = getCookie("theme");
    if (themeValue === "night") {
        setNight();
    } else if (themeValue === "light") {
        setLight();
    }

    // 3. التحقق من حالة تسجيل الدخول والصلاحيات
    const spcUsrValue = getCookie("loginUsr");
    const CtlLog = document.getElementById("CtlLog");
    const CtlLog2 = document.getElementById("CtlLog2");

    // إذا كان المستخدم محظوراً من الدخول، تبقى واجهة الحظر ظاهرة حتى مع تحديث الصفحة
    if (spcUsrValue === "err" && CtlLog && CtlLog2) {
        CtlLog.style.display = "none";
        CtlLog2.style.display = "block";
    }

    // إظهار أو إخفاء عناصر المشرف بناءً على الكوكيز
    if (spcUsrValue === "adminMohammadOdayNeen") {
        toggleAdminElements("block");
    } else {
        toggleAdminElements("none");
    }
});

// ==========================================
// 6. دوال تسجيل الدخول، الخروج، وإنشاء الحساب
// ==========================================
let loginAttempts = 0;

function getLogin() {
    const pwd = document.getElementById("pwd");
    const usr = document.getElementById("usr");
    const errorMSG = document.getElementById("errorMSG");
    const CtlLog = document.getElementById("CtlLog");
    const CtlLog2 = document.getElementById("CtlLog2");

    if (!pwd || !usr) return;

    // تنظيف المدخلات من المسافات الزائدة وتوحيد أحرف اسم المستخدم
    const cleanUser = usr.value.trim().toLowerCase();
    const cleanPass = pwd.value.trim();

    if (cleanPass === "MhOdayNeen@2026" && cleanUser === "@Admin") {
        setCookie("loginUsr", "adminMohammadOdayNeen", 360);
        window.location.href = "main.html"; // طريقة أكثر موثوقية للانتقال من window.open
    } else {
        loginAttempts++;
        if (errorMSG) {
            errorMSG.innerHTML = `<div class="alert alert-danger mt-2" role="alert">اسم المستخدم أو كلمة المرور غير صحيحة.</div>`;
            setTimeout(() => { errorMSG.innerHTML = ""; }, 2000);
        }
        if (loginAttempts >= 3) {
            setCookie("loginUsr", "err", 360);
            if (CtlLog) CtlLog.style.display = "none";
            if (CtlLog2) CtlLog2.style.display = "block";
        }
    }
}

function gestUser() {
    setCookie("loginUsr", "randome", 360);
    window.open("main.html", "_self");
}

function getOut() {
    setCookie("loginUsr", "randome", 360);
    window.open("index.html", "_self");
}

function logOff() {
    setCookie("loginUsr", "", 360);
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
        window.open(`https://wa.me{msg}`, "_self");
    } else {
        setCookie("loginFeild", "x", 360);
        if (errorMSG) {
            errorMSG.innerHTML = `<div class="alert alert-danger mt-2" role="alert">من فضلك قم بملء جميع الحقول المطلوبة.</div>`;
            setTimeout(() => { errorMSG.innerHTML = ""; }, 3500);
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
