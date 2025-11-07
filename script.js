// ============================================
// 飲料菜單數據
// ============================================

const drinkMenu = {
    "旺情鳳梨": {
        "HPP鮮榨梨可樂達": { M: 70, L: 85 },
        "旺情鳳梨綠": { M: 65, L: 80 }
    },
    "茶類飲品": {
        "百香蜜香綠": { M: 65, L: 80 },
        "阿薩姆紅茶拿鐵": { M: 70, L: 85 },
        "蜜香綠茶": { M: 40, L: 45 },
        "蜜香烏龍茶": { M: 45, L: 55 },
        "冷泡茶": { M: 45, L: 55 },
        "普洱茶": { M: 40, L: 45 },
        "檸檬冷泡": { M: 40, L: 45 },
        "百香檸檬綠": { M: 40, L: 45 },
        "蜜香烏龍綠": { M: 40, L: 45 },
        "烏龍茶": { M: 40, L: 45 }
    },
    "激推水果茶": {
        "激推水果茶": { M: 65, L: 80 },
        "百香芒果茶": { M: 70, L: 85 },
        "檸檬水果茶": { M: 40, L: 45 },
        "西番茶": { M: 40, L: 45 },
        "茶樹檸檬": { M: 40, L: 45 },
        "檸檬冷泡": { M: 40, L: 45 },
        "檸檬紅茶": { M: 40, L: 45 },
        "檸檬冷泡茶": { M: 45, L: 55 }
    },
    "經典飲品": {
        "鮮奶奶茶": { M: 65, L: 80 },
        "三分糖奶茶": { M: 65, L: 80 },
        "茶樹奶茶": { M: 40, L: 45 },
        "珍珠奶茶": { M: 55, L: 70 },
        "珍珠茶": { M: 45, L: 55 }
    },
    "獨門強沙冰": {
        "獨門強沙冰": { M: 80, L: 95 },
        "芒果沙冰": { M: 75, L: 90 },
        "草莓沙冰": { M: 60, L: 75 }
    },
    "茶奶雙響炮": {
        "鮮奶奶昔": { M: 65, L: 80 },
        "芋頭奶昔": { M: 70, L: 85 },
        "芝麻奶昔": { M: 70, L: 85 }
    },
    "咖啡飲品": {
        "拿鐵咖啡": { M: 70, L: 85 },
        "美式咖啡": { M: 50, L: 60 },
        "焦糖奶茶": { M: 70, L: 85 }
    }
};

// ============================================
// 常數設定
// ============================================

// const WEBHOOK_URL = 'https://hook.us2.make.com/vo3ot6v2ryay9n6ubl7qy6vgjpnx5r2p'; // 需要替換為實際的 Webhook URL
const WEBHOOK_URL = 'https://hook.us2.make.com/xxxxx'; // 需要替換為實際的 Webhook URL
const NOTIFICATION_DURATION = 3000; // ms

// ============================================
// 狀態管理
// ============================================

let cart = [];

// ============================================
// DOM 元素參考
// ============================================

const elements = {
    // 客戶信息
    customerName: document.getElementById('customerName'),
    phone: document.getElementById('phone'),
    email: document.getElementById('email'),

    // 商品選擇
    category: document.getElementById('category'),
    drink: document.getElementById('drink'),
    size: document.getElementById('size'),
    ice: document.getElementById('ice'),
    sugar: document.getElementById('sugar'),
    quantity: document.getElementById('quantity'),
    notes: document.getElementById('notes'),

    // 價格顯示
    itemPrice: document.getElementById('itemPrice'),

    // 購物車
    cartCount: document.getElementById('cartCount'),
    cartTotal: document.getElementById('cartTotal'),
    cartItems: document.getElementById('cartItems'),

    // 按鈕
    addToCartBtn: document.getElementById('addToCartBtn'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    checkoutBtn: document.getElementById('checkoutBtn'),

    // 通知與模態
    notification: document.getElementById('notification'),
    loadingOverlay: document.getElementById('loadingOverlay'),
    successModal: document.getElementById('successModal'),
    errorModal: document.getElementById('errorModal'),
    closeSuccessBtn: document.getElementById('closeSuccessBtn'),
    closeErrorBtn: document.getElementById('closeErrorBtn'),
    orderId: document.getElementById('orderId'),
    errorMessage: document.getElementById('errorMessage')
};

// ============================================
// 初始化
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // 初始化類別下拉選單
    initializeCategories();

    // 設定預設值
    elements.size.value = 'M';
    elements.ice.value = '去冰';
    elements.sugar.value = '微糖';

    // 綁定事件監聽器
    bindEventListeners();
});

// ============================================
// 事件綁定
// ============================================

function bindEventListeners() {
    // 類別變更
    elements.category.addEventListener('change', handleCategoryChange);

    // 飲料或尺寸變更
    elements.drink.addEventListener('change', updatePrice);
    elements.size.addEventListener('change', updatePrice);
    elements.quantity.addEventListener('change', updatePrice);

    // 加入購物車
    elements.addToCartBtn.addEventListener('click', handleAddToCart);

    // 清空購物車
    elements.clearCartBtn.addEventListener('click', handleClearCart);

    // 結帳
    elements.checkoutBtn.addEventListener('click', handleCheckout);

    // 關閉模態
    elements.closeSuccessBtn.addEventListener('click', closeSuccessModal);
    elements.closeErrorBtn.addEventListener('click', closeErrorModal);
}

// ============================================
// 類別管理
// ============================================

function initializeCategories() {
    const categories = Object.keys(drinkMenu);

    // 清空現有選項
    elements.category.innerHTML = '<option value="">-- 請選擇類別 --</option>';

    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat;
        option.textContent = cat;
        elements.category.appendChild(option);
    });
}

function handleCategoryChange() {
    const selectedCategory = elements.category.value;

    // 清空飲料選單
    elements.drink.innerHTML = '<option value="">-- 請先選擇類別 --</option>';
    elements.itemPrice.textContent = 'NT$ 0';

    if (!selectedCategory) {
        return;
    }

    // 獲取該類別的飲料
    const drinks = Object.keys(drinkMenu[selectedCategory]);

    // 填充飲料選單
    drinks.forEach(drinkName => {
        const option = document.createElement('option');
        option.value = drinkName;
        option.textContent = drinkName;
        elements.drink.appendChild(option);
    });
}

// ============================================
// 價格計算
// ============================================

function updatePrice() {
    const selectedCategory = elements.category.value;
    const selectedDrink = elements.drink.value;
    const selectedSize = elements.size.value;
    const selectedQuantity = parseInt(elements.quantity.value) || 1;

    if (!selectedCategory || !selectedDrink || !selectedSize) {
        elements.itemPrice.textContent = 'NT$ 0';
        return;
    }

    const unitPrice = drinkMenu[selectedCategory][selectedDrink][selectedSize];
    const itemTotal = unitPrice * selectedQuantity;

    elements.itemPrice.textContent = `NT$ ${itemTotal}`;
}

// ============================================
// 購物車管理
// ============================================

function handleAddToCart() {
    // 驗證必填欄位
    const selectedCategory = elements.category.value;
    const selectedDrink = elements.drink.value;
    const selectedSize = elements.size.value;
    const selectedIce = elements.ice.value;
    const selectedSugar = elements.sugar.value;
    const selectedQuantity = parseInt(elements.quantity.value) || 1;

    if (!selectedCategory || !selectedDrink || !selectedSize || !selectedIce || !selectedSugar) {
        showNotification('請填寫所有必填欄位！', 'error');
        return;
    }

    // 建立商品物件
    const unitPrice = drinkMenu[selectedCategory][selectedDrink][selectedSize];
    const itemTotal = unitPrice * selectedQuantity;

    const cartItem = {
        id: 'item-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
        category: selectedCategory,
        drink: selectedDrink,
        size: selectedSize,
        ice: selectedIce,
        sugar: selectedSugar,
        quantity: selectedQuantity,
        notes: elements.notes.value,
        unitPrice: unitPrice,
        itemTotal: itemTotal
    };

    // 加入購物車陣列
    cart.push(cartItem);

    // 更新購物車顯示
    updateCartDisplay();
    renderCartItems();

    // 清除表單
    clearItemForm();

    // 顯示成功訊息
    showNotification('✅ 已加入購物車！');
}

function handleClearCart() {
    if (cart.length === 0) {
        showNotification('購物車已經是空的', 'error');
        return;
    }

    if (confirm('確定要清空購物車嗎？')) {
        cart = [];
        updateCartDisplay();
        renderCartItems();
        showNotification('✅ 已清空購物車');
    }
}

function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.itemTotal, 0);

    elements.cartCount.textContent = totalItems;
    elements.cartTotal.textContent = `NT$ ${totalAmount}`;
}

function renderCartItems() {
    if (cart.length === 0) {
        elements.cartItems.innerHTML = '<div class="empty-cart">購物車空空如也 - 請先選購商品</div>';
        return;
    }

    elements.cartItems.innerHTML = cart.map(item => `
        <div class="cart-item" data-item-id="${item.id}">
            <div class="cart-item-header">
                <span class="item-name">${item.drink}</span>
                <span class="item-price">NT$ ${item.itemTotal}</span>
            </div>

            <div class="item-specs">
                <span class="spec-tag">🏷️ ${item.category}</span>
                <span class="spec-tag">📏 ${item.size}杯</span>
                <span class="spec-tag">❄️ ${item.ice}</span>
                <span class="spec-tag">🍯 ${item.sugar}</span>
            </div>

            ${item.notes ? `<div class="item-notes">備註: ${item.notes}</div>` : ''}

            <div class="item-controls">
                <div class="quantity-control">
                    <button type="button" class="quantity-btn" onclick="decreaseQuantity('${item.id}')" ${item.quantity === 1 ? 'disabled' : ''}>
                        −
                    </button>
                    <span class="quantity-display">數量: ${item.quantity}</span>
                    <button type="button" class="quantity-btn" onclick="increaseQuantity('${item.id}')" ${item.quantity >= 10 ? 'disabled' : ''}>
                        +
                    </button>
                </div>
                <button type="button" class="remove-btn" onclick="removeFromCart('${item.id}')">
                    🗑️ 移除
                </button>
            </div>
        </div>
    `).join('');
}

function increaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item && item.quantity < 10) {
        item.quantity++;
        item.itemTotal = item.unitPrice * item.quantity;
        updateCartDisplay();
        renderCartItems();
    }
}

function decreaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        item.itemTotal = item.unitPrice * item.quantity;
        updateCartDisplay();
        renderCartItems();
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    renderCartItems();
    showNotification('✅ 已移除商品');
}

function clearItemForm() {
    elements.category.value = '';
    elements.drink.innerHTML = '<option value="">-- 請先選擇類別 --</option>';
    elements.size.value = 'M';
    elements.ice.value = '去冰';
    elements.sugar.value = '微糖';
    elements.quantity.value = 1;
    elements.notes.value = '';
    elements.itemPrice.textContent = 'NT$ 0';
}

// ============================================
// 資料驗證
// ============================================

function validateCustomerInfo() {
    const name = elements.customerName.value.trim();
    const phone = elements.phone.value.trim();
    const email = elements.email.value.trim();

    // 驗證非空
    if (!name || !phone || !email) {
        return false;
    }

    // 驗證電話格式（簡單驗證）
    if (!/^09\d{8}$/.test(phone)) {
        return false;
    }

    // 驗證郵件格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return false;
    }

    return true;
}

// ============================================
// 結帳流程
// ============================================

function handleCheckout() {
    // 1. 檢查購物車
    if (cart.length === 0) {
        showNotification('購物車是空的，請先選購商品', 'error');
        return;
    }

    // 2. 驗證客戶資料
    if (!validateCustomerInfo()) {
        showNotification('請填寫完整且正確的基本資料', 'error');
        return;
    }

    // 3. 顯示載入狀態
    showLoadingState();

    // 4. 發送資料到 webhook
    submitOrder();
}

function showLoadingState() {
    elements.loadingOverlay.classList.add('show');
}

function hideLoadingState() {
    elements.loadingOverlay.classList.remove('show');
}

// ============================================
// 資料預處理
// ============================================

function prepareOrderData() {
    const customerName = elements.customerName.value.trim();
    const email = elements.email.value.trim();
    const phone = elements.phone.value.trim();

    // 統計資訊
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.itemTotal, 0);
    const itemTypes = cart.length;
    const avgPrice = Math.round(totalAmount / totalItems);

    // 客戶分級
    let customerTier = "Regular";
    if (totalAmount >= 500) customerTier = "VIP";
    else if (totalAmount >= 200) customerTier = "Gold";

    // 格式化字串
    const itemsDetail = cart.map(item =>
        `${item.drink}(${item.size}杯)x${item.quantity}杯=NT$${item.itemTotal}`
    ).join(' | ');

    const itemsSummary = cart.map(item =>
        `${item.drink}(${item.size})x${item.quantity}`
    ).join(', ');

    const categoryList = [...new Set(cart.map(item => item.category))].join(', ');

    const icePreference = cart.map(item => item.ice).join(', ');
    const sugarPreference = cart.map(item => item.sugar).join(', ');

    const orderSummary = `${itemTypes}種商品，共${totalItems}杯，總計NT$${totalAmount}`;

    const firstDrink = cart[0]?.drink || '';
    const firstCategory = cart[0]?.category || '';

    // 生成訂單ID
    const orderId = 'CO' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase();

    // 取得當前時間
    const now = new Date();
    const orderTime = now.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\//g, '/') +
                     ' ' + now.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

    return {
        orderId: orderId,
        orderTime: orderTime,
        customerName: customerName,
        email: email,
        phone: phone,
        customerTier: customerTier,
        totalItems: totalItems,
        totalAmount: totalAmount,
        avgPrice: avgPrice,
        itemTypes: itemTypes,
        items: cart,
        itemsDetail: itemsDetail,
        itemsSummary: itemsSummary,
        categoryList: categoryList,
        icePreference: icePreference,
        sugarPreference: sugarPreference,
        orderSummary: orderSummary,
        firstDrink: firstDrink,
        firstCategory: firstCategory
    };
}

// ============================================
// 訂單提交
// ============================================

async function submitOrder() {
    try {
        const orderData = prepareOrderData();

        // 檢查 webhook URL 是否配置
        if (WEBHOOK_URL === 'https://hook.us2.make.com/xxxxx') {
            // 示範模式：模擬成功
            console.log('訂單資料（測試模式）:', orderData);

            // 延遲以模擬網路請求
            await new Promise(resolve => setTimeout(resolve, 2000));

            showSuccessState(orderData.orderId);
            return;
        }

        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(orderData)
        });

        if (response.ok) {
            showSuccessState(orderData.orderId);
        } else {
            throw new Error('訂單提交失敗');
        }
    } catch (error) {
        console.error('錯誤:', error);
        showErrorState('訂單提交失敗，請稍後再試');
    }
}

function showSuccessState(orderId) {
    hideLoadingState();
    elements.orderId.textContent = `訂單編號：${orderId}`;
    elements.successModal.classList.add('show');

    // 清除購物車和表單
    setTimeout(() => {
        cart = [];
        elements.customerName.value = '';
        elements.phone.value = '';
        elements.email.value = '';
        clearItemForm();
        updateCartDisplay();
        renderCartItems();
    }, 2000);
}

function showErrorState(message) {
    hideLoadingState();
    elements.errorMessage.textContent = message;
    elements.errorModal.classList.add('show');
}

function closeSuccessModal() {
    elements.successModal.classList.remove('show');
}

function closeErrorModal() {
    elements.errorModal.classList.remove('show');
}

// ============================================
// 通知訊息
// ============================================

function showNotification(message, type = 'success') {
    elements.notification.textContent = message;
    elements.notification.className = 'notification show';

    if (type === 'error') {
        elements.notification.classList.add('error');
    }

    setTimeout(() => {
        elements.notification.classList.remove('show');
    }, NOTIFICATION_DURATION);
}
