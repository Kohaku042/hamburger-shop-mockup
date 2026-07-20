let cart = [];
let orderHistory = [];

const burgerListEl = document.getElementById('food-list');
const scrollLeftBtn = document.getElementById('scroll-left-btn');
const scrollRightBtn = document.getElementById('scroll-right-btn');
const modalOverlay = document.getElementById('modal-overlay');
const cartOverlay = document.getElementById('cart-overlay');
const trayContainer = document.getElementById('tray-container');
const trayBase = document.getElementById('tray-base');
const trayStack = document.getElementById('tray-stack');
const trayWarning = document.getElementById('tray-warning');
const cartListEl = document.getElementById('cart-list');
const cartTotalAmountEl = document.getElementById('cart-total-amount');
const headerOrderBtn = document.getElementById('header-order-btn');

const callStaffBtn = document.getElementById('call-staff-btn');
const orderHistoryBtn = document.getElementById('order-history-btn');
const checkoutBillBtn = document.getElementById('checkout-bill-btn');

const callStaffModal = document.getElementById('call-staff-modal');
const callStaffConfirmView = document.getElementById('call-staff-confirm-view');
const callStaffLoadingView = document.getElementById('call-staff-loading-view');
const callStaffCancelBtn = document.getElementById('call-staff-cancel-btn');
const callStaffConfirmBtn = document.getElementById('call-staff-confirm-btn');
const callStaffCloseBtn = document.getElementById('call-staff-close-btn');

const orderHistoryModal = document.getElementById('order-history-modal');
const orderHistoryClose = document.getElementById('order-history-close');
const orderHistoryList = document.getElementById('order-history-list');
const orderHistoryTotalAmount = document.getElementById('order-history-total-amount');

const checkoutModal = document.getElementById('checkout-modal');
const checkoutClose = document.getElementById('checkout-close');
const checkoutList = document.getElementById('checkout-list');
const checkoutTotalAmount = document.getElementById('checkout-total-amount');
const finalCheckoutBtn = document.getElementById('final-checkout-btn');

const successOverlay = document.getElementById('successOverlay');
const successModalContent = document.getElementById('successModalContent');
const checkCircle = document.getElementById('checkCircle');
const checkPath = document.getElementById('checkPath');

const customizeSection = document.getElementById('customize-section');
const prebuiltSection = document.getElementById('prebuilt-section');
const categoryTitle = document.getElementById('category-title');
const mSliderContainer = document.getElementById('m-slider-container');

const mTitle = document.getElementById('m-title');
const mDesc = document.getElementById('m-desc');
const mIngredients = document.getElementById('m-ingredients');
const mPrice = document.getElementById('m-price');
const mImage = document.getElementById('m-image');
const mVideo = document.getElementById('m-video');
const mSlider = document.getElementById('m-slider');
const addToTrayBtn = document.getElementById('add-to-tray-btn');

let currentSelectedBurger = null;

// ピンチイン・ピンチアウトの禁止
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

document.addEventListener('gesturestart', (e) => {
    e.preventDefault();
});

// ダブルタップズームの禁止
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        e.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// アイテムリストの描画
function renderItemList(items) {
    burgerListEl.innerHTML = '';
    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'food-card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <img src="${item.imageTb || item.image}" alt="${item.name}" class="food-img">
            <h4 class="food-name">${item.name}</h4>
            <div class="card-price-row">
                <p class="food-price">¥${item.price}</p>
                <button class="card-detail-btn" data-id="${item.id}">詳細を見る</button>
            </div>
            <button class="card-add-btn" data-id="${item.id}">トレイに追加</button>
        `;
        card.addEventListener('click', () => openModal(item));

        const addBtn = card.querySelector('.card-add-btn');
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(item, e);
        });

        burgerListEl.appendChild(card);
    });
}


let isUserDraggingSlider = false;
let autoPlayTimer = null;

function setupEventListeners() {
    // タブ切り替え
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            if (tab.classList.contains('active')) return;
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const category = tab.dataset.category;
            switchCategory(category);
        });
    });

    document.getElementById('modal-close').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    // スライダーと動画の連動
    mVideo.addEventListener('timeupdate', () => {
        if (!isUserDraggingSlider && mVideo.duration) {
            mSlider.value = (mVideo.currentTime / mVideo.duration) * 100;
        }
    });

    mSlider.addEventListener('input', (e) => {
        isUserDraggingSlider = true;
        mVideo.pause();
        if (mVideo.duration) {
            const val = e.target.value;
            mVideo.currentTime = (val / 100) * mVideo.duration;
        }
        clearTimeout(autoPlayTimer);
        autoPlayTimer = setTimeout(() => {
            isUserDraggingSlider = false;
            mVideo.play();
        }, 2000); // 2秒後に再開
    });

    addToTrayBtn.addEventListener('click', (e) => {
        if (currentSelectedBurger) {
            addToCart(currentSelectedBurger, e);
            closeModal();
        }
    });

    trayContainer.addEventListener('click', openCart);
    if (headerOrderBtn) {
        headerOrderBtn.addEventListener('click', (e) => {
            if (cart.length === 0) {
                showEmptyCartWarning(e.currentTarget, 60);
            } else {
                openCart();
            }
        });
    }

    // カート閉じる
    document.getElementById('cart-close').addEventListener('click', closeCart);
    const checkoutBtn = document.getElementById('checkout-btn');

    let closeTimeout;

    const resetSuccessAnimation = () => {
        if (!checkCircle) return;
        checkCircle.classList.remove('animate-circle');
        checkPath.classList.remove('animate-check');
        successModalContent.classList.remove('animate-bounce-pop');
        void successModalContent.offsetWidth;
    };

    const startSuccessAnimation = () => {
        if (!successOverlay) return;
        successOverlay.classList.add('show-overlay');
        successModalContent.classList.add('animate-bounce-pop');
        checkCircle.classList.add('animate-circle');
        checkPath.classList.add('animate-check');
    };

    const closeSuccessModal = () => {
        if (!successOverlay) return;
        successOverlay.classList.remove('show-overlay');
        resetSuccessAnimation();
    };

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', (e) => {
            if (cart.length === 0) {
                showEmptyCartWarning(e.currentTarget);
            } else {
                // ボタンの連続クリックの防止
                checkoutBtn.disabled = true;

                // カートの中身を注文履歴に移動
                const orderTime = new Date();
                const hh = String(orderTime.getHours()).padStart(2, '0');
                const mm = String(orderTime.getMinutes()).padStart(2, '0');
                const timeStr = `${hh}:${mm}`;

                cart.forEach(item => {
                    orderHistory.push({
                        ...item,
                        orderTime: timeStr,
                        status: '調理中' // 本来ならバックエンドへ送る
                    });
                });

                cart = []; // カートを空にする
                renderCartList();
                updateTrayStack();
                closeCart();

                resetSuccessAnimation();
                startSuccessAnimation();

                clearTimeout(closeTimeout);
                closeTimeout = setTimeout(() => {
                    closeSuccessModal();
                    checkoutBtn.disabled = false;

                    // ハンバーガータブに戻す
                    const tabs = document.querySelectorAll('.tab');
                    tabs.forEach(t => t.classList.remove('active'));
                    const burgerTab = document.querySelector('.tab[data-category="burger"]');
                    if (burgerTab) burgerTab.classList.add('active');
                    switchCategory('burger');
                }, 3500);
            }
        });
    }

    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCart();
    });

    if (callStaffBtn) {
        callStaffBtn.addEventListener('click', () => {
            callStaffConfirmView.style.display = 'block';
            callStaffLoadingView.style.display = 'none';
            callStaffModal.classList.add('active');
        });
    }
    if (callStaffCancelBtn) {
        callStaffCancelBtn.addEventListener('click', () => {
            callStaffModal.classList.remove('active');
        });
    }
    if (callStaffConfirmBtn) {
        callStaffConfirmBtn.addEventListener('click', () => {
            callStaffConfirmView.style.display = 'none';
            callStaffLoadingView.style.display = 'block';
        });
    }
    if (callStaffCloseBtn) {
        callStaffCloseBtn.addEventListener('click', () => {
            callStaffModal.classList.remove('active');
        });
    }

    if (orderHistoryBtn) {
        orderHistoryBtn.addEventListener('click', () => {
            renderOrderHistory();
            orderHistoryModal.classList.add('active');
        });
    }
    if (orderHistoryClose) {
        orderHistoryClose.addEventListener('click', () => {
            orderHistoryModal.classList.remove('active');
        });
    }
    if (orderHistoryModal) {
        orderHistoryModal.addEventListener('click', (e) => {
            if (e.target === orderHistoryModal) orderHistoryModal.classList.remove('active');
        });
    }

    if (checkoutBillBtn) {
        checkoutBillBtn.addEventListener('click', () => {
            renderCheckoutList();
            checkoutModal.classList.add('active');
        });
    }
    if (checkoutClose) {
        checkoutClose.addEventListener('click', () => {
            checkoutModal.classList.remove('active');
        });
    }
    if (checkoutModal) {
        checkoutModal.addEventListener('click', (e) => {
            if (e.target === checkoutModal) checkoutModal.classList.remove('active');
        });
    }

    if (finalCheckoutBtn) {
        finalCheckoutBtn.addEventListener('click', () => {
            // バックエンドへ送る処理（今回は省略）
        });
    }

    burgerListEl.addEventListener('scroll', updateScrollArrows);
    window.addEventListener('resize', updateScrollArrows);
    scrollLeftBtn.addEventListener('click', () => {
        burgerListEl.scrollBy({ left: -320, behavior: 'smooth' });
    });
    scrollRightBtn.addEventListener('click', () => {
        burgerListEl.scrollBy({ left: 320, behavior: 'smooth' });
    });

    document.addEventListener('touchstart', resetIdleTimer);
    document.addEventListener('click', resetIdleTimer);
    document.addEventListener('scroll', resetIdleTimer);
}

function updateScrollArrows() {
    const maxScroll = burgerListEl.scrollWidth - burgerListEl.clientWidth;
    if (burgerListEl.scrollLeft > 0) {
        scrollLeftBtn.classList.add('show');
    } else {
        scrollLeftBtn.classList.remove('show');
    }
    if (burgerListEl.scrollLeft < maxScroll - 1) {
        scrollRightBtn.classList.add('show');
    } else {
        scrollRightBtn.classList.remove('show');
    }
}

function switchCategory(category) {
    let items = [];
    let title = '';

    if (category === 'burger') {
        items = burgers;
        title = 'ハンバーガー';
        customizeSection.style.display = 'flex';
        prebuiltSection.style.height = '';
    } else {
        customizeSection.style.display = 'none';
        prebuiltSection.style.height = '80%';
        if (category === 'side') { items = sides; title = 'サイド'; }
        else if (category === 'drink') { items = drinks; title = 'ドリンク'; }
        else if (category === 'dessert') { items = desserts; title = 'デザート'; }
    }

    categoryTitle.textContent = title;
    renderItemList(items);
    burgerListEl.scrollLeft = 0;
    setTimeout(updateScrollArrows, 100);
}

function openModal(item) {
    currentSelectedBurger = item;
    mTitle.textContent = item.name;
    mDesc.textContent = item.desc;
    mIngredients.textContent = item.ingredients;
    mPrice.textContent = `¥${item.price}`;

    mImage.src = item.image;

    if (item.video) {
        mVideo.src = item.video;
        mVideo.style.display = 'block';
        if (mSliderContainer) mSliderContainer.style.display = 'flex';
        mImage.style.display = 'block';
        mImage.style.width = '';
        mImage.style.height = '';
        mImage.style.objectFit = '';

        mVideo.load();
        mSlider.value = 0;

        mVideo.onloadeddata = () => {
            mImage.style.display = 'none';
            isUserDraggingSlider = false;
            mVideo.play();
        };
    } else {
        mVideo.style.display = 'none';
        mVideo.pause();
        if (mSliderContainer) mSliderContainer.style.display = 'none';

        mImage.style.display = 'block';
        mImage.style.width = '100%';
        mImage.style.height = '100%';
        mImage.style.objectFit = 'contain';
        mImage.style.borderRadius = 'var(--radius-lg)';
    }

    modalOverlay.classList.add('active');
}

function closeModal() {
    modalOverlay.classList.remove('active');
    mVideo.pause();
    currentSelectedBurger = null;
}

function addToCart(burger, event) {
    const existing = cart.find(item => item.id === burger.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...burger, qty: 1 });
    }

    playFlyingAnimation(burger.imageTb || burger.image, event);

    setTimeout(updateTrayStack, 600);

    resetIdleTimer();
    updateOrderBtnsState();
}

function playFlyingAnimation(imgSrc, event) {
    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;

    const trayRect = trayContainer.getBoundingClientRect();
    const endX = trayRect.left + (trayRect.width / 2) - 30;
    const endY = trayRect.top - 20;

    const flyingEl = document.createElement('img');
    flyingEl.src = imgSrc;
    flyingEl.className = 'flying-item';
    flyingEl.style.left = `${startX}px`;
    flyingEl.style.top = `${startY}px`;
    document.body.appendChild(flyingEl);

    requestAnimationFrame(() => {
        flyingEl.style.left = `${endX}px`;
        flyingEl.style.top = `${endY}px`;
        flyingEl.style.transform = 'scale(0.5) rotate(360deg)';
        flyingEl.style.opacity = '0.5';
    });

    setTimeout(() => {
        document.body.removeChild(flyingEl);
    }, 600);
}

function updateTrayStack() {
    trayStack.innerHTML = '';
    let displayCount = 0;
    cart.forEach(item => {
        for (let i = 0; i < item.qty; i++) {
            if (displayCount > 15) break;
            const img = document.createElement('img');
            img.src = item.imageTb || item.image;
            img.className = 'stacked-img';
            trayStack.appendChild(img);
            displayCount++;
        }
    });
}


function openCart() {
    renderCartList();
    cartOverlay.classList.add('active');
    trayWarning.classList.remove('show'); // 警告を消す
}

function closeCart() {
    cartOverlay.classList.remove('active');
}

function renderCartList() {
    cartListEl.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartListEl.innerHTML = '<p class="empty-cart-text">トレイは空です。</p>';
    } else {
        cart.forEach(item => {
            total += item.price * item.qty;

            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.imageTb || item.image}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">¥${item.price}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span class="item-qty">${item.qty}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                    <button class="delete-btn" data-id="${item.id}">×</button>
                </div>
            `;
            cartListEl.appendChild(el);
        });
    }

    cartTotalAmountEl.textContent = `¥${total}`;

    document.querySelectorAll('.qty-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => updateQty(e.target.dataset.id, 1));
    });
    document.querySelectorAll('.qty-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => updateQty(e.target.dataset.id, -1));
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => removeItem(e.target.dataset.id));
    });
    updateOrderBtnsState();
}

function updateQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeItem(id);
        } else {
            renderCartList();
            updateTrayStack();
        }
    }
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    renderCartList();
    updateTrayStack();
    if (cart.length === 0) closeCart();
}

let idleTimer = null;

function resetIdleTimer() {
    clearTimeout(idleTimer);
    trayWarning.classList.remove('show');
    trayContainer.classList.remove('bounce');

    if (cart.length > 0 && !cartOverlay.classList.contains('active')) {
        idleTimer = setTimeout(() => {
            trayWarning.classList.add('show');
            trayContainer.classList.add('bounce');
        }, 10000); // 10秒
    }
}


function updateOrderBtnsState() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (cart.length === 0) {
        if (headerOrderBtn) headerOrderBtn.classList.add('disabled-grayscale');
        if (checkoutBtn) checkoutBtn.classList.add('disabled-grayscale');
    } else {
        if (headerOrderBtn) headerOrderBtn.classList.remove('disabled-grayscale');
        if (checkoutBtn) checkoutBtn.classList.remove('disabled-grayscale');
    }
}

function showEmptyCartWarning(targetEl, verticalOffset = 0) {
    const tooltip = document.createElement('div');
    tooltip.className = 'empty-cart-warning';
    tooltip.textContent = '商品を追加してください！';

    const rect = targetEl.getBoundingClientRect();
    tooltip.style.left = `${rect.left + rect.width / 2}px`;
    tooltip.style.top = `${rect.top - 10 + verticalOffset}px`;

    document.body.appendChild(tooltip);

    setTimeout(() => tooltip.classList.add('show'), 10);

    setTimeout(() => {
        tooltip.classList.remove('show');
        setTimeout(() => tooltip.remove(), 300);
    }, 2000);
}



// 行数が多いため分けて記述している。
let customBurgerIngredients = [];
let currentCustomTotal = 0;
let customItemIdCounter = 0;

const customizeBtn = document.getElementById('customize-btn');
const customModal = document.getElementById('custom-burger-modal');
const customModalClose = document.getElementById('custom-modal-close');
const customCloseWarning = document.getElementById('custom-close-warning');
const warningCancelBtn = document.getElementById('warning-cancel-btn');
const warningConfirmBtn = document.getElementById('warning-confirm-btn');

const customStepTabs = document.querySelectorAll('.custom-step-tab');
const customIngredientsPanel = document.getElementById('custom-ingredients-panel');
const customStackContainer = document.getElementById('custom-stack-container');
const customTotalPriceEl = document.getElementById('custom-total-price');
const customAddToCartBtn = document.getElementById('custom-add-to-cart-btn');

function initCustomBurger() {
    if (customizeBtn) {
        customizeBtn.addEventListener('click', openCustomModal);
    }

    customModalClose.addEventListener('click', handleCustomModalClose);
    warningCancelBtn.addEventListener('click', () => customCloseWarning.classList.remove('active'));
    warningConfirmBtn.addEventListener('click', forceCloseCustomModal);

    customStepTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            customStepTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderCustomIngredients(tab.dataset.step);
        });
    });

    customAddToCartBtn.addEventListener('click', (e) => {
        if (customBurgerIngredients.length === 0) return;

        const customBurgerItem = {
            id: 'custom-' + Date.now(),
            name: 'オリジナルカスタムバーガー',
            price: currentCustomTotal,
            image: 'assets/images/custom_burger_placeholder.png',
            desc: 'お客様がカスタマイズしたオリジナルバーガーです。',
            ingredients: customBurgerIngredients.map(i => i.name).join('、')
        };

        addToCart(customBurgerItem, e);
        forceCloseCustomModal();
    });
}

function openCustomModal() {
    customModal.classList.add('active');
    customBurgerIngredients = [];
    currentCustomTotal = 100;
    customStackContainer.innerHTML = '';

    // 上下バンズを初期配置
    const bottomBun = document.createElement('div');
    bottomBun.className = 'custom-build-item fixed-bun-bottom';
    bottomBun.innerHTML = `<div class="ingredient-bun-bottom"></div>`;
    // 上下バンズの削除イベントは追加しない
    customStackContainer.appendChild(bottomBun);

    const topBun = document.createElement('div');
    topBun.className = 'custom-build-item fixed-bun-top';
    topBun.innerHTML = `<div class="ingredient-bun-top"></div>`;
    customStackContainer.appendChild(topBun);

    updateCustomTotal();

    // 初期タブを選択状態にする
    customStepTabs.forEach(t => t.classList.remove('active'));
    customStepTabs[0].classList.add('active');
    renderCustomIngredients('patty');
}

function handleCustomModalClose() {
    if (customBurgerIngredients.length > 0) {
        // 中身がある場合は警告
        customCloseWarning.classList.add('active');
    } else {
        forceCloseCustomModal();
    }
}

if (customModal) {
    customModal.addEventListener('click', (e) => {
        if (e.target === customModal) {
            handleCustomModalClose();
        }
    });
}

function forceCloseCustomModal() {
    customCloseWarning.classList.remove('active');
    customModal.classList.remove('active');
}

function renderCustomIngredients(step) {
    customIngredientsPanel.innerHTML = '';
    const items = customIngredientsData.filter(item => item.step === step);

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'custom-ingredient-card';
        card.innerHTML = `
            <div class="custom-ingredient-info">
                <span class="custom-ingredient-name">${item.name}</span>
                <span class="custom-ingredient-price">+¥${item.price}</span>
            </div>
            <div class="ingredient-img ${item.cssClass}"></div>
        `;

        // タップで追加
        card.addEventListener('click', () => addCustomIngredient(item));

        customIngredientsPanel.appendChild(card);
    });
}

function addCustomIngredient(itemData) {
    const buildItem = document.createElement('div');
    buildItem.className = 'custom-build-item';
    const uniqueId = 'c-item-' + (customItemIdCounter++);
    buildItem.id = uniqueId;

    buildItem.innerHTML = `<div class="ingredient-img ${itemData.cssClass}"></div>`;

    // タップで削除
    buildItem.addEventListener('click', () => removeCustomIngredient(uniqueId, itemData));

    customStackContainer.appendChild(buildItem);

    customBurgerIngredients.push({ uniqueId, ...itemData });
    currentCustomTotal += itemData.price;
    updateCustomTotal();
}

function removeCustomIngredient(uniqueId, itemData) {
    const el = document.getElementById(uniqueId);
    if (el) {
        el.style.opacity = '0';
        el.style.transform = 'scale(0.8) translateX(-50px)';
        setTimeout(() => {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, 200);
    }

    customBurgerIngredients = customBurgerIngredients.filter(i => i.uniqueId !== uniqueId);
    currentCustomTotal -= itemData.price;
    updateCustomTotal();
}

function updateCustomTotal() {
    customTotalPriceEl.textContent = '¥' + currentCustomTotal;
    if (customBurgerIngredients.length > 0) {
        customAddToCartBtn.classList.remove('disabled-grayscale');
    } else {
        customAddToCartBtn.classList.add('disabled-grayscale');
    }
}


function renderOrderHistory() {
    orderHistoryList.innerHTML = '';
    let total = 0;

    if (orderHistory.length === 0) {
        orderHistoryList.innerHTML = '<p class="empty-cart-text">注文履歴はありません。</p>';
    } else {
        orderHistory.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;

            const el = document.createElement('div');
            el.className = 'order-item';
            el.innerHTML = `
                <span class="col-time">${item.orderTime}</span>
                <span class="col-img"><img src="${item.imageTb || item.image}" alt=""></span>
                <span class="col-name">${item.name}</span>
                <span class="col-price">¥${item.price}</span>
                <span class="col-qty">${item.qty}</span>
                <span class="col-subtotal">¥${subtotal}</span>
                <span class="col-status"><span class="status-badge">${item.status}</span></span>
            `;
            orderHistoryList.appendChild(el);
        });
    }
    orderHistoryTotalAmount.textContent = `¥${total}`;
}

function renderCheckoutList() {
    checkoutList.innerHTML = '';
    let total = 0;

    if (orderHistory.length === 0) {
        checkoutList.innerHTML = '<p class="empty-cart-text">お会計する商品はありません。</p>';
    } else {
        // 重複をマージする
        const mergedMap = new Map();
        orderHistory.forEach(item => {
            if (mergedMap.has(item.id)) {
                const existing = mergedMap.get(item.id);
                existing.qty += item.qty;
            } else {
                mergedMap.set(item.id, { ...item });
            }
        });

        const mergedItems = Array.from(mergedMap.values());

        mergedItems.forEach(item => {
            const subtotal = item.price * item.qty;
            total += subtotal;

            const el = document.createElement('div');
            el.className = 'order-item';
            el.innerHTML = `
                <span class="col-img"><img src="${item.imageTb || item.image}" alt=""></span>
                <span class="col-name">${item.name}</span>
                <span class="col-price">¥${item.price}</span>
                <span class="col-qty">${item.qty}</span>
                <span class="col-subtotal">¥${subtotal}</span>
                <span class="col-status"><span class="status-badge">${item.status}</span></span>
            `;
            checkoutList.appendChild(el);
        });
    }
    checkoutTotalAmount.textContent = `¥${total}`;
}


let inactivityTimer;
const adScreen = document.getElementById('ad-screen');
const adVideo = adScreen.querySelector('.ad-video');

function showAdScreen() {
    if (cart.length === 0) {
        adScreen.classList.add('active');
        if (adVideo.paused) {
            adVideo.play().catch(e => console.log("Auto-play prevented", e));
        }
    }
}

function hideAdScreen() {
    if (adScreen.classList.contains('active')) {
        adScreen.classList.remove('active');
        setTimeout(() => {
            if (!adScreen.classList.contains('active')) {
                adVideo.pause();
                adVideo.currentTime = 0;
            }
        }, 500);
    }
}

function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    hideAdScreen();
    inactivityTimer = setTimeout(showAdScreen, 20000);
}

const interactionEvents = ['touchstart', 'click', 'scroll', 'mousedown', 'mousemove']; // ※デバッグ用にPC操作も追加している
interactionEvents.forEach(event => {
    document.addEventListener(event, resetInactivityTimer, { passive: true });
});

// タップされたら終了
adScreen.addEventListener('click', (e) => {
    e.stopPropagation();
    resetInactivityTimer();
});

function initCopyright() {
    const copyRightName = "©Potemayorca"
    const copyright = document.getElementById('copyright-text');
    const adCopyright = document.getElementById('ad-copyright-text');
    copyright.textContent = copyRightName;
    adCopyright.textContent = copyRightName;
}


function init() {
    renderItemList(burgers);
    setupEventListeners();
    initCustomBurger();
    resetIdleTimer();
    resetInactivityTimer();
    updateOrderBtnsState();
    setTimeout(updateScrollArrows, 100);
    initCopyright()
}

init();