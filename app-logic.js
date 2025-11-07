const apps = [
    { name: "كو كو لايف", image: "coco_live.jpg", pricePer1000: 0.9, minQuantity: 10000, placeholder: "كوينز، الحد الأدنى: 10000" },
    { name: "أهلا شات", image: "ahla_chat.jpg", pricePer1000: 0.8, minQuantity: 10000, placeholder: "كوينز، الحد الأدنى: 10000" },
    { name: "هلا شات", image: "hala_chat.jpg", pricePer1000: 1.1, minQuantity: 5000, placeholder: "جوهرة، الحد الأدنى: 5000" },
    { name: "وناسة", image: "wanasa.jpg", pricePer1000: 0.75, minQuantity: 15000, placeholder: "ماسات، الحد الأدنى: 15000" },
    { name: "سول شيل", image: "soul_chill.jpg", pricePer1000: 1.2, minQuantity: 3000, placeholder: "كوينز، الحد الأدنى: 3000" },
    { name: "مرحبا شات", image: "marhaba_chat.jpg", pricePer1000: 0.95, minQuantity: 10000, placeholder: "عملة، الحد الأدنى: 10000" },
    { name: "تاكا تاكا", image: "taka_taka.jpg", pricePer1000: 1.0, minQuantity: 5000, placeholder: "كوينز، الحد الأدنى: 5000" },
    { name: "سول بو", image: "soul_bo.jpg", pricePer1000: 0.85, minQuantity: 8000, placeholder: "جوهرة، الحد الأدنى: 8000" },
    { name: "بيجو لايف", image: "bigo_live.jpg", pricePer1000: 0.6, minQuantity: 20000, placeholder: "ماسات، الحد الأدنى: 20000" },
    { name: "بارتي ستار", image: "party_star.jpg", pricePer1000: 1.05, minQuantity: 6000, placeholder: "كوينز، الحد الأدنى: 6000" }
];

const appListContainer = document.querySelector('.app-list-container');
const purchaseModal = document.getElementById('purchaseModal');
const closeButton = document.querySelector('.close-button');
const quantityInput = document.getElementById('quantity');
const priceDisplay = document.getElementById('currentPrice');

let currentApp = null;

// عناصر نافذة الإشعار المخصصة
const customAlert = document.getElementById('customAlert');
const customAlertMessage = document.getElementById('customAlertMessage');
const customAlertCloseButton = document.getElementById('customAlertCloseButton');

// 1. 💡 دالة لإظهار الإشعار المخصص (بدلاً من alert())
function showCustomAlert(message) {
    customAlertMessage.innerHTML = message;
    customAlert.style.display = 'block';
}

// إغلاق نافذة الإشعار المخصصة
customAlertCloseButton.onclick = function() {
    customAlert.style.display = 'none';
};

// 2. إنشاء بطاقات التطبيقات
apps.forEach(app => {
    const card = document.createElement('div');
    card.classList.add('app-card');
    card.innerHTML = `
        <img src="${app.image}" alt="${app.name}" class="app-image">
        <h2>${app.name}</h2>
    `;
    card.addEventListener('click', () => openPurchaseModal(app));
    appListContainer.appendChild(card);
});

// 3. فتح النافذة المنبثقة
function openPurchaseModal(app) {
    currentApp = app;
    document.getElementById('modalAppName').textContent = app.name;
    document.getElementById('modalAppImage').src = app.image;
    
    // تحديث مكان الكمية لتوضيح الحد الأدنى
    quantityInput.placeholder = `أدخل الكمية المطلوبة هنا (${app.placeholder})`;
    quantityInput.value = app.minQuantity; // تعبئة القيمة الافتراضية
    
    // تحديث السعر مباشرة عند فتح النافذة
    updatePriceDisplay();

    purchaseModal.style.display = 'block';
}

// 4. تحديث عرض السعر
function updatePriceDisplay() {
    // إزالة أي رموز غير رقمية من حقل الكمية وتجنب الكسر إذا كان النص فارغاً
    const quantityText = quantityInput.value.replace(/[^\d.]/g, ''); 
    const quantityValue = parseFloat(quantityText);

    let price = 0;

    if (!isNaN(quantityValue) && quantityValue >= currentApp.minQuantity) {
        // formula: Price = (Input Quantity / 1000) * Price Per 1000
        price = (quantityValue / 1000) * currentApp.pricePer1000;
        priceDisplay.textContent = price.toFixed(2); // عرض السعر مع تقريب لأقرب منزلتين عشريتين
        return;
    }
    
    // عرض '0' إذا كانت الكمية غير صحيحة أو أقل من الحد الأدنى
    priceDisplay.textContent = '0';
}

// ربط الدالة بمدخل الكمية ليتم التحديث في الوقت الفعلي
quantityInput.oninput = updatePriceDisplay;

// 5. إغلاق النافذة
closeButton.onclick = function() {
    purchaseModal.style.display = 'none';
};
window.onclick = function(event) {
    if (event.target == purchaseModal) {
        purchaseModal.style.display = 'none';
    }
};

// 6. وظيفة إتمام الطلب (مع فحص الحد الأدنى ورسالة التحذير المخصصة)
function completePurchase() {
    const userId = document.getElementById('userId').value.trim();
    const quantityText = quantityInput.value.replace(/[^\d.]/g, ''); 
    const quantityValue = parseFloat(quantityText);
    
    const minQ = currentApp.minQuantity;

    // 1. فحص إيدي المستخدم
    if (!userId) {
        showCustomAlert("🔴 الرجاء إدخال إيدي المستخدم.");
        return;
    }

    // 2. فحص الكمية والحد الأدنى
    if (isNaN(quantityValue) || quantityValue < minQ) {
        showCustomAlert(`🔴 الرجاء إدخال كمية صحيحة. الحد الأدنى: ${minQ} (${currentApp.placeholder})`);
        return;
    }

    // 3. رسالة التخيل المطلوبة (كمحاكاة لعملية الدفع/التحقق)
    showCustomAlert("✅ تم استلام طلبك! سيتم شحن رصيد بقيمة: " + priceDisplay.textContent + " $");

    // إغلاق النافذة الأساسية بعد محاولة الطلب الفاشلة أو الناجحة
    purchaseModal.style.display = 'none';
}
