// ==================== INITIAL DATA ====================
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80';

const DEFAULT_PRODUCTS = [
  {
    id: 1, sku: 'SS-101', name: 'เสื้อวิ่งระบายอากาศ AeroDry Pro', category: 'เสื้อวิ่ง/ออกกำลังกาย',
    price: 350, colors: ['ดำ', 'ขาว', 'เขียวนีออน'],
    image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=600&q=80',
    stock: { S: 12, M: 20, L: 18, XL: 8 }
  },
  {
    id: 2, sku: 'SS-102', name: 'เสื้อกล้ามเทรนนิ่ง Muscle Fit', category: 'เสื้อวิ่ง/ออกกำลังกาย',
    price: 290, colors: ['ดำ', 'เทาเข้ม', 'กรมท่า'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80',
    stock: { S: 10, M: 15, L: 14, XL: 6 }
  },
  {
    id: 3, sku: 'SS-201', name: 'กางเกงวิ่งขาสั้น 2-in-1 ซับในกระชับ', category: 'กางเกงกีฬา',
    price: 420, colors: ['ดำ', 'กรมท่า'],
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80',
    stock: { S: 8, M: 16, L: 12, XL: 5 }
  },
  {
    id: 4, sku: 'SS-202', name: 'กางเกงวอร์มขาจั๊ม Flex Jogger', category: 'กางเกงกีฬา',
    price: 590, colors: ['ดำ', 'เทาอ่อน'],
    image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=600&q=80',
    stock: { S: 6, M: 12, L: 10, XL: 7 }
  },
  {
    id: 5, sku: 'SS-301', name: 'ชุดเซ็ตออกกำลังกาย Sport Style Tracksuit', category: 'ชุดเซ็ต/วอร์ม',
    price: 890, colors: ['ดำ-เขียว', 'กรมท่า-ขาว'],
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80',
    stock: { S: 5, M: 9, L: 8, XL: 4 }
  },
  {
    id: 6, sku: 'SS-401', name: 'สปอร์ตบรา High-Support Seamless', category: 'สปอร์ตบรา/เลกกิ้ง',
    price: 390, colors: ['ดำ', 'ชมพูพาสเทล', 'เขียวมิ้นท์'],
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80',
    stock: { S: 14, M: 18, L: 10, XL: 3 }
  },
  {
    id: 7, sku: 'SS-402', name: 'กางเกงเลกกิ้งเอวสูง Sculpt Fit', category: 'สปอร์ตบรา/เลกกิ้ง',
    price: 490, colors: ['ดำ', 'น้ำตาลมอคค่า', 'เทา'],
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=600&q=80',
    stock: { S: 11, M: 15, L: 9, XL: 4 }
  },
  {
    id: 8, sku: 'SS-103', name: 'เสื้อโปโลกีฬา Sport Classic', category: 'เสื้อวิ่ง/ออกกำลังกาย',
    price: 450, colors: ['ขาว', 'ดำ', 'น้ำเงิน'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
    stock: { S: 9, M: 14, L: 12, XL: 6 }
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'ORD-2601',
    date: '09/12/2026 11:20',
    channel: 'TikTok Shop',
    customer: { name: 'คุณกิตติพงษ์ ใจดี', phone: '089-456-7890', address: '123/4 หมู่ 5 ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000' },
    items: [
      { productId: 1, sku: 'SS-101', name: 'เสื้อวิ่งระบายอากาศ AeroDry Pro', color: 'ดำ', size: 'L', price: 350, qty: 2, image: DEFAULT_PRODUCTS[0].image }
    ],
    subtotal: 700, shipping: 0, discount: 70, total: 630,
    paymentMethod: 'ชำระผ่านแพลตฟอร์ม',
    status: 'รอดำเนินการแพ็ค',
    tracking: ''
  },
  {
    id: 'ORD-2600',
    date: '09/12/2026 09:45',
    channel: 'LINE OA',
    customer: { name: 'คุณศิริพร รักสุขภาพ', phone: '081-234-5678', address: '88 คอนโดลุมพินี ถ.พระราม 9 ห้วยขวาง กทม. 10310' },
    items: [
      { productId: 6, sku: 'SS-401', name: 'สปอร์ตบรา High-Support Seamless', color: 'เขียวมิ้นท์', size: 'M', price: 390, qty: 1, image: DEFAULT_PRODUCTS[5].image },
      { productId: 7, sku: 'SS-402', name: 'กางเกงเลกกิ้งเอวสูง Sculpt Fit', color: 'ดำ', size: 'M', price: 490, qty: 1, image: DEFAULT_PRODUCTS[6].image }
    ],
    subtotal: 880, shipping: 35, discount: 0, total: 915,
    paymentMethod: 'โอนเงิน / PromptPay',
    status: 'จัดส่งแล้ว',
    tracking: 'TH01458963214'
  }
];

// ==================== STATE ====================
let products = JSON.parse(localStorage.getItem('ss_products_v2')) || DEFAULT_PRODUCTS;
let orders = JSON.parse(localStorage.getItem('ss_orders_v2')) || DEFAULT_ORDERS;
let cart = [];
let currentCategory = 'ทั้งหมด';
let discountAmount = 0;
let discountText = '';

// Modal state
let selectedProduct = null;
let selectedColor = '';
let selectedSize = '';

function saveData() {
  localStorage.setItem('ss_products_v2', JSON.stringify(products));
  localStorage.setItem('ss_orders_v2', JSON.stringify(orders));
  updatePendingBadge();
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('translate-y-20', 'opacity-0');
  setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 2600);
}

// ==================== NAVIGATION ====================
function switchTab(tab) {
  ['pos', 'orders', 'inventory', 'dashboard'].forEach(t => {
    document.getElementById(`view-${t}`).classList.add('hidden');
    const btn = document.getElementById(`tab-${t}`);
    btn.classList.remove('bg-emerald-500', 'text-slate-950', 'font-semibold', 'shadow-sm');
    btn.classList.add('text-slate-300');
  });
  document.getElementById(`view-${tab}`).classList.remove('hidden');
  const activeBtn = document.getElementById(`tab-${tab}`);
  activeBtn.classList.remove('text-slate-300');
  activeBtn.classList.add('bg-emerald-500', 'text-slate-950', 'font-semibold', 'shadow-sm');

  if (tab === 'orders') renderOrders();
  if (tab === 'inventory') renderInventory();
  if (tab === 'dashboard') renderDashboard();
}

function updatePendingBadge() {
  const pendingCount = orders.filter(o => o.status === 'รอดำเนินการแพ็ค').length;
  document.getElementById('badge-pending').textContent = pendingCount;
}

// ==================== POS PRODUCTS ====================
function setCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(btn => {
    if (btn.textContent === cat) {
      btn.className = 'cat-btn active px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 text-white whitespace-nowrap';
    } else {
      btn.className = 'cat-btn px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 whitespace-nowrap';
    }
  });
  renderProducts();
}

function renderProducts() {
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  const grid = document.getElementById('product-grid');

  const filtered = products.filter(p => {
    const matchCat = currentCategory === 'ทั้งหมด' || p.category === currentCategory;
    const matchQuery = p.name.toLowerCase().includes(query) || p.sku.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white p-10 rounded-2xl text-center text-slate-400 text-sm border border-slate-200/80">ไม่พบสินค้าที่ค้นหา</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const totalStock = Object.values(p.stock).reduce((a, b) => a + b, 0);
    const outOfStock = totalStock <= 0;
    const imgSrc = p.image || FALLBACK_IMAGE;

    return `
      <div onclick="${outOfStock ? '' : `openVariantModal(${p.id})`}"
        class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200/80 transition flex flex-col justify-between ${outOfStock ? 'opacity-60 cursor-not-allowed' : 'hover:border-emerald-500 hover:shadow-md cursor-pointer group'}">
        <div>
          <!-- Product Image Header -->
          <div class="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
            <img src="${imgSrc}" alt="${p.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
              class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300">
            <span class="absolute top-2.5 right-2.5 text-[11px] font-mono bg-slate-900/80 backdrop-blur-xs text-white px-2 py-0.5 rounded-md shadow-xs">
              ${p.sku}
            </span>
            ${outOfStock ? `
              <div class="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
                <span class="bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full">สินค้าหมด</span>
              </div>
            ` : ''}
          </div>

          <div class="p-4 pb-2">
            <p class="text-[11px] text-emerald-600 font-medium">${p.category}</p>
            <h3 class="font-bold text-slate-800 text-sm mt-0.5 line-clamp-2">${p.name}</h3>
          </div>
        </div>

        <div class="px-4 pb-4 pt-2">
          <div class="flex items-center justify-between mb-2 pt-2 border-t border-slate-100">
            <span class="font-bold text-base text-slate-900">฿${p.price.toLocaleString()}</span>
            <span class="text-[11px] font-medium ${totalStock > 5 ? 'text-slate-500' : 'text-rose-500 font-semibold'}">
              ${outOfStock ? 'หมดชั่วคราว' : `คงเหลือ ${totalStock} ตัว`}
            </span>
          </div>
          <div class="flex gap-1">
            ${['S', 'M', 'L', 'XL'].map(sz => `
              <span class="flex-1 text-center text-[10px] py-0.5 rounded ${p.stock[sz] > 0 ? 'bg-slate-100 text-slate-700 font-medium' : 'bg-rose-50 text-rose-300 line-through'}">
                ${sz}:${p.stock[sz]}
              </span>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ==================== VARIANT MODAL ====================
function openVariantModal(productId) {
  selectedProduct = products.find(p => p.id === productId);
  if (!selectedProduct) return;

  selectedColor = selectedProduct.colors[0];
  selectedSize = ['S', 'M', 'L', 'XL'].find(sz => selectedProduct.stock[sz] > 0) || '';

  const imgEl = document.getElementById('vm-image');
  imgEl.src = selectedProduct.image || FALLBACK_IMAGE;
  imgEl.onerror = () => { imgEl.src = FALLBACK_IMAGE; };

  document.getElementById('vm-sku').textContent = selectedProduct.sku;
  document.getElementById('vm-name').textContent = selectedProduct.name;
  document.getElementById('vm-price').textContent = `฿${selectedProduct.price.toLocaleString()}`;

  renderVariantSelectors();

  const modal = document.getElementById('variant-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeVariantModal() {
  const modal = document.getElementById('variant-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderVariantSelectors() {
  document.getElementById('vm-colors').innerHTML = selectedProduct.colors.map(c => `
    <button onclick="selectColor('${c}')" class="px-3 py-1.5 rounded-xl text-xs font-medium border transition ${selectedColor === c ? 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}">
      ${c}
    </button>
  `).join('');

  document.getElementById('vm-sizes').innerHTML = ['S', 'M', 'L', 'XL'].map(sz => {
    const qty = selectedProduct.stock[sz];
    const disabled = qty <= 0;
    const active = selectedSize === sz;
    return `
      <button ${disabled ? 'disabled' : `onclick="selectSize('${sz}')"`}
        class="py-2 rounded-xl border text-center transition ${disabled ? 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed' : active ? 'border-emerald-500 bg-emerald-500 text-slate-950 font-bold shadow-xs' : 'border-slate-200 hover:border-slate-400 text-slate-700'}">
        <div class="text-xs font-bold">${sz}</div>
        <div class="text-[10px] ${active ? 'text-slate-900' : 'text-slate-400'}">เหลือ ${qty}</div>
      </button>
    `;
  }).join('');

  document.getElementById('vm-confirm-btn').disabled = !selectedSize;
}

function selectColor(c) {
  selectedColor = c;
  renderVariantSelectors();
}

function selectSize(sz) {
  selectedSize = sz;
  renderVariantSelectors();
}

function confirmAddToCart() {
  if (!selectedProduct || !selectedSize) return;

  const existing = cart.find(item => item.productId === selectedProduct.id && item.size === selectedSize && item.color === selectedColor);
  const currentQtyInCart = cart
    .filter(item => item.productId === selectedProduct.id && item.size === selectedSize)
    .reduce((sum, item) => sum + item.qty, 0);

  if (currentQtyInCart + 1 > selectedProduct.stock[selectedSize]) {
    showToast(`⚠️ สต็อกไซส์ ${selectedSize} ไม่เพียงพอ (เหลือ ${selectedProduct.stock[selectedSize]} ตัว)`);
    return;
  }

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      productId: selectedProduct.id,
      sku: selectedProduct.sku,
      name: selectedProduct.name,
      color: selectedColor,
      size: selectedSize,
      price: selectedProduct.price,
      image: selectedProduct.image || FALLBACK_IMAGE,
      qty: 1
    });
  }

  closeVariantModal();
  renderCart();
  showToast(`เพิ่ม ${selectedProduct.name} (${selectedSize}) ลงตะกร้าแล้ว`);
}

// ==================== CART MANAGEMENT ====================
function renderCart() {
  const container = document.getElementById('cart-items');
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cart-count').textContent = `${totalItems} ชิ้น`;
  document.getElementById('btn-checkout').disabled = cart.length === 0;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-slate-400 text-center py-10">
        <span class="text-4xl mb-2">🛒</span>
        <p class="text-xs font-medium">ยังไม่มีสินค้าในรายการสั่งซื้อ</p>
        <p class="text-[11px] mt-0.5">คลิกเลือกเสื้อผ้าทางด้านซ้ายเพื่อเริ่มขาย</p>
      </div>
    `;
    updateCartSummary();
    return;
  }

  container.innerHTML = cart.map((item, idx) => `
    <div class="p-2.5 bg-slate-50 rounded-xl border border-slate-200/70 flex items-center justify-between gap-2.5">
      <img src="${item.image || FALLBACK_IMAGE}" alt="${item.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
        class="w-11 h-11 rounded-lg object-cover bg-white border border-slate-200 shrink-0">
      <div class="min-w-0 flex-1">
        <p class="text-xs font-bold text-slate-800 truncate">${item.name}</p>
        <div class="flex items-center gap-1.5 mt-1">
          <span class="text-[10px] font-bold bg-slate-800 text-white px-1.5 py-0.2 rounded">ไซส์ ${item.size}</span>
          <span class="text-[10px] bg-white border border-slate-200 text-slate-600 px-1.5 py-0.2 rounded">สี${item.color}</span>
          <span class="text-xs font-semibold text-emerald-600 ml-1">฿${(item.price * item.qty).toLocaleString()}</span>
        </div>
      </div>
      <div class="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shrink-0">
        <button onclick="updateCartQty(${idx}, -1)" class="w-6 h-6 rounded hover:bg-slate-100 text-slate-600 font-bold text-xs">-</button>
        <span class="w-5 text-center text-xs font-bold">${item.qty}</span>
        <button onclick="updateCartQty(${idx}, 1)" class="w-6 h-6 rounded hover:bg-slate-100 text-slate-600 font-bold text-xs">+</button>
      </div>
    </div>
  `).join('');

  updateCartSummary();
}

function updateCartQty(idx, delta) {
  const item = cart[idx];
  const product = products.find(p => p.id === item.productId);
  if (delta > 0) {
    const currentTotalSizeQty = cart
      .filter(c => c.productId === item.productId && c.size === item.size)
      .reduce((s, c) => s + c.qty, 0);
    if (currentTotalSizeQty + 1 > product.stock[item.size]) {
      showToast(`⚠️ สต็อกไซส์ ${item.size} เหลือเพียง ${product.stock[item.size]} ตัว`);
      return;
    }
  }
  item.qty += delta;
  if (item.qty <= 0) {
    cart.splice(idx, 1);
  }
  renderCart();
}

function clearCart() {
  cart = [];
  discountAmount = 0;
  discountText = '';
  document.getElementById('discount-input').value = '';
  renderCart();
}

function applyDiscount() {
  const raw = document.getElementById('discount-input').value.trim().toUpperCase();
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  if (!raw) {
    discountAmount = 0;
    discountText = '';
  } else if (raw === 'SPORT10') {
    discountAmount = Math.round(subtotal * 0.10);
    discountText = '(SPORT10 -10%)';
    showToast('ใช้โค้ดส่วนลด 10% สำเร็จ!');
  } else if (!isNaN(Number(raw)) && Number(raw) >= 0) {
    discountAmount = Number(raw);
    discountText = '(ส่วนลดพิเศษ)';
    showToast(`หักส่วนลด ฿${discountAmount} แล้ว`);
  } else {
    showToast('❌ โค้ดส่วนลดไม่ถูกต้อง (ลองใช้ SPORT10 หรือใส่ตัวเลขบาท)');
    return;
  }
  updateCartSummary();
}

function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = cart.length > 0 ? Number(document.getElementById('shipping-fee').value) : 0;

  if (discountText.includes('SPORT10')) {
    discountAmount = Math.round(subtotal * 0.10);
  }

  const validDiscount = Math.min(discountAmount, subtotal);
  const total = Math.max(0, subtotal + shipping - validDiscount);

  document.getElementById('summary-subtotal').textContent = `฿${subtotal.toLocaleString()}`;
  document.getElementById('summary-shipping').textContent = `฿${shipping.toLocaleString()}`;
  document.getElementById('discount-label').textContent = discountText;
  document.getElementById('summary-discount').textContent = `-฿${validDiscount.toLocaleString()}`;
  document.getElementById('summary-total').textContent = `฿${total.toLocaleString()}`;

  return { subtotal, shipping, discount: validDiscount, total };
}

// ==================== CHECKOUT & ORDER CREATION ====================
function openCheckoutModal() {
  const { total } = updateCartSummary();
  document.getElementById('modal-total').textContent = `฿${total.toLocaleString()}`;
  document.getElementById('qr-amount').textContent = `฿${total.toLocaleString()}`;

  const modal = document.getElementById('checkout-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function toggleQR(show) {
  document.getElementById('qr-box').style.display = show ? 'block' : 'none';
}

function completeOrder() {
  const name = document.getElementById('cust-name').value.trim();
  const phone = document.getElementById('cust-phone').value.trim();
  const address = document.getElementById('cust-address').value.trim();

  if (!name || !phone || !address) {
    showToast('⚠️ กรุณากรอกชื่อ เบอร์โทร และที่อยู่จัดส่งให้ครบถ้วน');
    return;
  }

  const { subtotal, shipping, discount, total } = updateCartSummary();
  const channel = document.getElementById('order-channel').value;
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

  cart.forEach(item => {
    const prod = products.find(p => p.id === item.productId);
    if (prod && prod.stock[item.size] >= item.qty) {
      prod.stock[item.size] -= item.qty;
    }
  });

  const now = new Date();
  const dateStr = now.toLocaleDateString('th-TH') + ' ' + now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
  const newOrder = {
    id: `ORD-${Math.floor(2602 + orders.length)}`,
    date: dateStr,
    channel,
    customer: { name, phone, address },
    items: JSON.parse(JSON.stringify(cart)),
    subtotal,
    shipping,
    discount,
    total,
    paymentMethod,
    status: 'รอดำเนินการแพ็ค',
    tracking: ''
  };

  orders.unshift(newOrder);
  saveData();

  document.getElementById('cust-name').value = '';
  document.getElementById('cust-phone').value = '';
  document.getElementById('cust-address').value = '';
  clearCart();
  renderProducts();
  closeCheckoutModal();

  openReceiptModal(newOrder);
  showToast('🎉 บันทึกออเดอร์และตัดสต็อกเรียบร้อย!');
}

// ==================== RECEIPT / SHIPPING LABEL ====================
function openReceiptModal(order) {
  document.getElementById('rec-channel').textContent = order.channel;
  document.getElementById('rec-id').textContent = `#${order.id}`;
  document.getElementById('rec-date').textContent = order.date;
  document.getElementById('rec-cust-name').textContent = order.customer.name;
  document.getElementById('rec-cust-phone').textContent = `โทร: ${order.customer.phone}`;
  document.getElementById('rec-cust-address').textContent = order.customer.address;

  const isCOD = order.paymentMethod.includes('COD');
  const badge = document.getElementById('rec-payment-badge');
  badge.textContent = isCOD ? `เก็บเงินปลายทาง ฿${order.total.toLocaleString()}` : 'ชำระเงินเรียบร้อยแล้ว';
  badge.className = isCOD ? 'font-bold text-[11px] text-rose-600' : 'font-bold text-[11px] text-emerald-700';

  document.getElementById('rec-items').innerHTML = order.items.map(i => `
    <tr>
      <td class="py-1.5">${i.name} <span class="font-semibold">(${i.size} / ${i.color})</span></td>
      <td class="py-1.5 text-center">${i.qty}</td>
      <td class="py-1.5 text-right">฿${(i.price * i.qty).toLocaleString()}</td>
    </tr>
  `).join('');

  document.getElementById('rec-subtotal').textContent = `฿${order.subtotal.toLocaleString()}`;
  document.getElementById('rec-shipping').textContent = `฿${order.shipping.toLocaleString()}`;
  document.getElementById('rec-discount').textContent = `-฿${order.discount.toLocaleString()}`;
  document.getElementById('rec-pay-method').textContent = order.paymentMethod;
  document.getElementById('rec-total').textContent = `฿${order.total.toLocaleString()}`;

  const modal = document.getElementById('receipt-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeReceiptModal() {
  const modal = document.getElementById('receipt-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ==================== ONLINE ORDERS TAB ====================
function renderOrders() {
  const statusFilter = document.getElementById('filter-order-status').value;
  const list = document.getElementById('orders-list');

  const filtered = orders.filter(o => statusFilter === 'all' || o.status === statusFilter);

  if (filtered.length === 0) {
    list.innerHTML = `<div class="col-span-full bg-white p-10 rounded-2xl text-center text-slate-400 text-sm border border-slate-200/80">ไม่มีรายการออเดอร์ในสถานะนี้</div>`;
    return;
  }

  list.innerHTML = filtered.map(o => {
    const statusColor = o.status === 'จัดส่งแล้ว' ? 'bg-emerald-100 text-emerald-800' :
                        o.status === 'ยกเลิก' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800';
    return `
      <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-200/80 flex flex-col justify-between gap-4">
        <div>
          <div class="flex flex-wrap justify-between items-center gap-2 pb-3 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <span class="font-mono font-bold text-sm text-slate-900">#${o.id}</span>
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">${o.channel}</span>
            </div>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full ${statusColor}">${o.status}</span>
          </div>

          <div class="mt-3 text-xs space-y-1">
            <p class="font-bold text-slate-800">${o.customer.name} <span class="font-normal text-slate-500">(${o.customer.phone})</span></p>
            <p class="text-slate-600 line-clamp-1">📍 ${o.customer.address}</p>
            <p class="text-slate-400 text-[11px]">🕒 ${o.date} • ${o.paymentMethod}</p>
          </div>

          <div class="mt-3 bg-slate-50 rounded-xl p-2.5 space-y-2 text-xs">
            ${o.items.map(i => `
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <img src="${i.image || FALLBACK_IMAGE}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" class="w-8 h-8 rounded object-cover border border-slate-200 shrink-0">
                  <span class="text-slate-700 truncate">${i.name} <b>(${i.size}/${i.color})</b> x${i.qty}</span>
                </div>
                <span class="font-medium shrink-0">฿${(i.price * i.qty).toLocaleString()}</span>
              </div>
            `).join('')}
            <div class="flex justify-between font-bold text-slate-900 pt-1.5 border-t border-slate-200">
              <span>ยอดสุทธิ</span>
              <span class="text-emerald-600">฿${o.total.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div class="pt-2 flex flex-wrap items-center gap-2">
          <input type="text" id="track-${o.id}" value="${o.tracking}" placeholder="กรอกเลขพัสดุ (Tracking)..."
            class="flex-1 min-w-[150px] text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500">
          <button onclick="saveTracking('${o.id}')" class="px-3 py-2 rounded-xl text-xs font-bold bg-emerald-500 hover:bg-emerald-600 text-slate-950 transition">
            🚚 แจ้งส่งของ
          </button>
          <button onclick='openReceiptModal(${JSON.stringify(o)})' class="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition">
            🖨️ ใบปะหน้า
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function saveTracking(orderId) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  const trackVal = document.getElementById(`track-${orderId}`).value.trim();
  order.tracking = trackVal;
  order.status = 'จัดส่งแล้ว';
  saveData();
  renderOrders();
  showToast(`อัปเดตสถานะออเดอร์ #${orderId} เป็นจัดส่งแล้ว`);
}

// ==================== INVENTORY TAB ====================
function renderInventory() {
  const tbody = document.getElementById('inventory-table-body');
  tbody.innerHTML = products.map(p => {
    const total = Object.values(p.stock).reduce((a, b) => a + b, 0);
    return `
      <tr class="hover:bg-slate-50/80">
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <img src="${p.image || FALLBACK_IMAGE}" alt="${p.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
              class="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0">
            <div>
              <p class="font-bold text-slate-800 text-xs">${p.name}</p>
              <p class="text-[11px] font-mono text-slate-400">${p.sku} • สี: ${p.colors.join(', ')}</p>
              <button onclick="editProductImage(${p.id})" class="text-[11px] text-emerald-600 hover:underline mt-0.5 font-medium">
                🖼️ เปลี่ยนลิงก์รูปภาพ
              </button>
            </div>
          </div>
        </td>
        <td class="py-3 px-4 text-xs text-slate-600">${p.category}</td>
        <td class="py-3 px-4 text-xs font-bold text-slate-800">฿${p.price.toLocaleString()}</td>
        ${['S', 'M', 'L', 'XL'].map(sz => `
          <td class="py-3 px-2 text-center">
            <div class="inline-flex items-center border border-slate-200 rounded-lg bg-white">
              <button onclick="adjustStock(${p.id}, '${sz}', -1)" class="px-2 py-1 text-xs text-slate-500 hover:bg-slate-100">-</button>
              <span class="px-2 text-xs font-bold ${p.stock[sz] <= 3 ? 'text-rose-600' : 'text-slate-800'}">${p.stock[sz]}</span>
              <button onclick="adjustStock(${p.id}, '${sz}', 1)" class="px-2 py-1 text-xs text-slate-500 hover:bg-slate-100">+</button>
            </div>
          </td>
        `).join('')}
        <td class="py-3 px-4 text-right font-bold text-xs ${total <= 10 ? 'text-rose-600' : 'text-emerald-600'}">
          ${total} ตัว
        </td>
      </tr>
    `;
  }).join('');
}

function editProductImage(productId) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  const newUrl = prompt(`ใส่ลิงก์ URL รูปภาพใหม่สำหรับ "${prod.name}":`, prod.image || '');
  if (newUrl !== null && newUrl.trim() !== '') {
    prod.image = newUrl.trim();
    saveData();
    renderInventory();
    renderProducts();
    showToast('อัปเดตรูปภาพสินค้าเรียบร้อยแล้ว');
  }
}

function adjustStock(productId, size, delta) {
  const prod = products.find(p => p.id === productId);
  if (!prod) return;
  prod.stock[size] = Math.max(0, prod.stock[size] + delta);
  saveData();
  renderInventory();
  renderProducts();
}

function openAddProductModal() {
  const modal = document.getElementById('add-product-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAddProductModal() {
  const modal = document.getElementById('add-product-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function saveNewProduct() {
  const sku = document.getElementById('np-sku').value.trim();
  const name = document.getElementById('np-name').value.trim();
  const price = Number(document.getElementById('np-price').value);
  const image = document.getElementById('np-image').value.trim() || FALLBACK_IMAGE;
  const category = document.getElementById('np-category').value;
  const colors = document.getElementById('np-colors').value.split(',').map(c => c.trim()).filter(Boolean);

  if (!sku || !name || !price) {
    showToast('⚠️ กรุณากรอก SKU ชื่อสินค้า และราคา');
    return;
  }

  const newProd = {
    id: Date.now(),
    sku,
    name,
    category,
    price,
    image,
    colors: colors.length ? colors : ['ดำ'],
    stock: {
      S: Math.max(0, Number(document.getElementById('np-s').value) || 0),
      M: Math.max(0, Number(document.getElementById('np-m').value) || 0),
      L: Math.max(0, Number(document.getElementById('np-l').value) || 0),
      XL: Math.max(0, Number(document.getElementById('np-xl').value) || 0),
    }
  };

  products.unshift(newProd);
  saveData();
  renderInventory();
  renderProducts();
  closeAddProductModal();
  document.getElementById('np-sku').value = '';
  document.getElementById('np-name').value = '';
  document.getElementById('np-price').value = '';
  document.getElementById('np-image').value = '';
  showToast(`เพิ่มสินค้า ${name} เรียบร้อยแล้ว`);
}

function resetDemoData() {
  localStorage.removeItem('ss_products_v2');
  localStorage.removeItem('ss_orders_v2');
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  orders = JSON.parse(JSON.stringify(DEFAULT_ORDERS));
  saveData();
  renderInventory();
  renderProducts();
  renderOrders();
  showToast('รีเซ็ตข้อมูลตัวอย่างและรูปภาพเรียบร้อย');
}

// ==================== DASHBOARD TAB ====================
function renderDashboard() {
  const validOrders = orders.filter(o => o.status !== 'ยกเลิก');
  const totalRevenue = validOrders.reduce((s, o) => s + o.total, 0);
  const totalOrders = validOrders.length;
  const aov = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
  const totalItems = validOrders.reduce((s, o) => s + o.items.reduce((is, i) => is + i.qty, 0), 0);

  document.getElementById('kpi-revenue').textContent = `฿${totalRevenue.toLocaleString()}`;
  document.getElementById('kpi-orders').textContent = `${totalOrders} ออเดอร์`;
  document.getElementById('kpi-aov').textContent = `฿${aov.toLocaleString()}`;
  document.getElementById('kpi-items').textContent = `${totalItems} ตัว`;

  const channelMap = {};
  validOrders.forEach(o => {
    channelMap[o.channel] = (channelMap[o.channel] || 0) + o.total;
  });
  const sortedChannels = Object.entries(channelMap).sort((a, b) => b[1] - a[1]);

  if (sortedChannels.length > 0) {
    document.getElementById('kpi-top-channel').textContent = sortedChannels[0][0];
    document.getElementById('kpi-top-channel-val').textContent = `ยอดขาย ฿${sortedChannels[0][1].toLocaleString()}`;
  }

  document.getElementById('channel-breakdown').innerHTML = sortedChannels.length ? sortedChannels.map(([ch, val]) => {
    const pct = totalRevenue > 0 ? Math.round((val / totalRevenue) * 100) : 0;
    return `
      <div>
        <div class="flex justify-between text-xs mb-1">
          <span class="font-semibold text-slate-700">${ch}</span>
          <span class="font-bold text-slate-900">฿${val.toLocaleString()} (${pct}%)</span>
        </div>
        <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div class="h-full bg-emerald-500 rounded-full" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }).join('') : `<p class="text-xs text-slate-400">ยังไม่มีข้อมูลยอดขาย</p>`;

  const prodMap = {};
  validOrders.forEach(o => {
    o.items.forEach(i => {
      if (!prodMap[i.name]) prodMap[i.name] = { qty: 0, rev: 0, image: i.image || FALLBACK_IMAGE };
      prodMap[i.name].qty += i.qty;
      prodMap[i.name].rev += i.price * i.qty;
    });
  });
  const topProds = Object.entries(prodMap).sort((a, b) => b[1].qty - a[1].qty).slice(0, 5);

  document.getElementById('top-products-list').innerHTML = topProds.length ? topProds.map(([name, data], idx) => `
    <div class="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
      <div class="flex items-center gap-3">
        <span class="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">${idx + 1}</span>
        <img src="${data.image}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" class="w-10 h-10 rounded-lg object-cover border border-slate-200 shrink-0">
        <div>
          <p class="text-xs font-bold text-slate-800">${name}</p>
          <p class="text-[11px] text-slate-500">ขายแล้ว ${data.qty} ตัว</p>
        </div>
      </div>
      <span class="text-xs font-bold text-emerald-600">฿${data.rev.toLocaleString()}</span>
    </div>
  `).join('') : `<p class="text-xs text-slate-400">ยังไม่มีข้อมูลสินค้าขายดี</p>`;
}

// ==================== INIT ====================
renderProducts();
renderCart();
updatePendingBadge();
