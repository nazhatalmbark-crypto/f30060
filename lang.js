/* lang.js - عربي / English + إصلاح renderAll + الأرقام
   يُحمَّل بعد السكربت الرئيسي في index.html */

var LANG = 'ar';
try { LANG = localStorage.getItem('pos_lang') || 'ar'; } catch (e) {}

/* الأرقام: إنكليزي عند اختيار English */
function money(n) {
  return Number(n || 0).toLocaleString(LANG === 'en' ? 'en-US' : 'ar-IQ');
}

/* إصلاح renderAll: يستدعي كل دوال العرض */
function renderAll() {
  const a = acc();
  if (!a) return;
  document.getElementById('admin-panel').style.display = isAdminUser() ? 'block' : 'none';
  updateHeaderForSection(currentSection);
  renderLicenseCountdown();
  renderProductsGrid();
  renderCartView();
  renderFinanceView();
  renderCustomersView();
  renderCustomerDetailView();
  renderReceiptInvoiceView();
  renderInvoiceSettingsView();
  renderInvoicesView();
  renderWarehousesAndReports();
}

/* قاموس الترجمة */
const ORIG = new WeakMap();
const I18N = {
  'إدارة المبيعات والمخازن':'Sales & Inventory Management',
  'إدارة الفواتير، المخازن، العملاء، السندات، والمالية':'Invoices, inventory, customers, vouchers and finance',
  'اسم المستخدم أو المتجر':'Username or store name',
  'اكتب اسم المستخدم أو المتجر':'Enter username or store name',
  'دخول للنظام':'Log in',
  'الرئيسية':'Home','المبيعات':'Sales','المخازن':'Warehouses','التقارير':'Reports','المالية':'Finance','المخزن':'Inventory',
  'لإدارة المبيعات':'Sales management',
  'قائمة الفواتير':'Invoices','سجل الفواتير المباعة':'Sold invoices log',
  'إنشاء فاتورة':'New invoice','إصدار الفواتير والطباعة':'Issue and print invoices',
  'إدارة المشتريات والمخزون':'Manage purchases and stock',
  'العملاء':'Customers','إدارة العملاء والديون':'Manage customers and debts',
  'إرجاع بيع':'Sales return','قائمة المرتجعات':'Returns list',
  'السندات':'Vouchers','سندات قبض وصرف':'Receipt and payment vouchers',
  'رجوع':'Back','إلغاء':'Cancel','إضافة':'Add','نشط':'Active',
  'كود التفعيل':'Activation code','تفعيل الكود':'Activate code',
  'إعدادات الفاتورة':'Invoice settings','النسخ الاحتياطي':'Backup','الموردين':'Suppliers',
  'العميل - زبون نقدي':'Customer - Cash','زبون نقدي':'Cash customer',
  'المواد':'Items','+ إضافة':'+ Add','+ مادة':'+ Item',
  'المجموع':'Total','الواصل':'Paid','الباقي':'Remaining',
  'كامل المبلغ':'Full amount','أجل':'On credit','الخصم (د.ع)':'Discount (IQD)',
  '🖨️ بيع وطباعة الفاتورة':'🖨️ Sell & print invoice',
  '💾 حفظ بدون طباعة':'💾 Save without printing',
  'اختيار المواد':'Select items',
  'ابحث باسم أو باركود...':'Search by name or barcode...',
  'ابحث عن عميل...':'Search customer...',
  'بحث في السندات...':'Search vouchers...',
  'إضافة مادة جديدة':'Add new item','إضافة مادة':'Add item','اسم المادة':'Item name',
  'سعر البيع (د.ع)':'Selling price (IQD)',
  'سعر الشراء / التكلفة (د.ع)':'Cost price (IQD)',
  'الكمية في المخزون':'Stock quantity',
  'المخزن / الفرع':'Warehouse / branch',
  'كود باركود (اختياري)':'Barcode (optional)',
  'حفظ المادة':'Save item',
  'قائمة شراء':'Purchase list','عرض المواد':'View items','سجل الشراء':'Purchase log',
  'إضافة فاتورة مورد جديدة':'Add a new supplier invoice',
  'إدارة المواد والأرصدة':'Manage items and balances',
  'عرض فواتير الموردين':'View supplier invoices',
  'تأكيد الشراء وتحديث المخزون':'Confirm purchase & update stock',
  'المخازن والفروع':'Warehouses & branches',
  '+ إضافة مادة':'+ Add item',
  'الكل':'All','سند قبض':'Receipt voucher','سند دفع':'Payment voucher','سند صرف':'Expense voucher',
  'المرتجعات':'Returns','+ سند جديد':'+ New voucher','سند جديد':'New voucher',
  'إنشاء سند جديد':'Create voucher','حفظ السند':'Save voucher',
  'المبلغ (د.ع)':'Amount (IQD)','نوع السند':'Voucher type',
  'الاسم / البيان':'Name / description',
  '👤+ إضافة عميل':'👤+ Add customer','إضافة عميل':'Add customer','إضافة عميل جديد':'Add new customer',
  'اسم العميل':'Customer name','رقم الهاتف':'Phone number','الموقع':'Location','أقرب شارع':'Nearest street',
  'حفظ العميل':'Save customer','رجوع للعملاء':'Back to customers','ملف العميل':'Customer file',
  'الاسم':'Name','الدين':'Debt','✓ الاسم':'✓ Name','🧾 الفواتير':'🧾 Invoices','📈 الدين':'📈 Debt',
  'الفواتير':'Invoices','الصندوق':'Cash box','ملخص التقارير':'Reports summary',
  'طباعة PDF':'Print PDF',
  'تأكيد المرتجع وإعادة الرصيد':'Confirm return & restock',
  'المادة المرتجعة':'Returned item','الكمية المرتجعة':'Returned quantity',
  'إرجاع بيع / تسجيل مرتجع':'Sales return / record return',
  'نعم، قص وصل':'Yes, print receipt','لا، بدون وصل':'No receipt',
  'تنزيل نسخة احتياطية':'Download backup','استعادة نسخة احتياطية':'Restore backup',
  'النسخ الاحتياطي للبيانات':'Data backup',
  'أزرار الحفظ والطباعة':'Save and print buttons',
  'ميزات الفاتورة':'Invoice features','سلوك الفاتورة':'Invoice behavior',
  'بيع وطباعة فقط':'Sell & print only',
  'حفظ بدون طباعة فقط':'Save without printing only',
  'الاثنان معاً':'Both',
  'تفعيل الهدايا':'Enable gifts','تفعيل الخصم':'Enable discount',
  'إظهار الديون السابقة':'Show previous debts',
  'تفعيل النسخة المدفوعة':'Activate paid version',
  'يوم':'Days','ساعة':'Hours','دقيقة':'Minutes','ثانية':'Seconds',
  'لا توجد مواد مضافة بعد. اضغط (+ مادة) لإضافة موادك.':'No items yet. Tap (+ Item) to add yours.',
  'لا توجد مواد في الفاتورة حالياً. اضغط (+ إضافة) لاختيار المواد.':'No items in the invoice. Tap (+ Add) to choose items.',
  'لا توجد فواتير صادرة بعد.':'No invoices yet.',
  'لا يوجد عملاء مضافون بعد. اضغط (إضافة عميل) بالأسفل.':'No customers yet. Tap (Add customer) below.'
};

function trText(node) {
  if (!ORIG.has(node)) ORIG.set(node, node.nodeValue);
  const o = ORIG.get(node);
  if (LANG !== 'en') { if (node.nodeValue !== o) node.nodeValue = o; return; }
  const t = o.trim();
  let r = I18N[t];
  if (r === undefined) {
    r = t.replace(/د\.ع/g, 'IQD');
    if (r === t) { if (node.nodeValue !== o) node.nodeValue = o; return; }
  }
  node.nodeValue = o.replace(t, r);
}

function walk(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) { if (n.nodeValue.trim()) trText(n); }
  if (root.querySelectorAll) root.querySelectorAll('[placeholder]').forEach(el => {
    if (!el.dataset.ph) el.dataset.ph = el.placeholder;
    el.placeholder = LANG === 'en' ? (I18N[el.dataset.ph] || el.dataset.ph) : el.dataset.ph;
  });
}

function walkAll() {
  walk(document.getElementById('login-screen'));
  walk(document.getElementById('app-shell'));
}

function setLang(l) {
  LANG = l;
  try { localStorage.setItem('pos_lang', l); } catch (e) {}
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'en' ? 'ltr' : 'rtl';
  document.querySelectorAll('.lang-btn').forEach(b => { b.textContent = l === 'en' ? 'عربي' : 'English'; });
  walkAll();
  if (appState.currentUser) renderAll();
}

function makeLangBtn() {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'lang-btn';
  b.onclick = () => setLang(LANG === 'ar' ? 'en' : 'ar');
  return b;
}

(function initLang() {
  const top = makeLangBtn();
  top.className = 'top-icon-btn lang-btn';
  top.style.width = 'auto';
  top.style.padding = '0 8px';
  top.style.fontSize = '11px';
  document.getElementById('top-theme-btn').after(top);

  const login = makeLangBtn();
  login.className = 'btn btn-muted lang-btn';
  login.style.marginTop = '12px';
  document.querySelector('.login-card').appendChild(login);

  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType === 3) { if (n.nodeValue.trim()) trText(n); }
    else if (n.nodeType === 1) walk(n);
  }))).observe(document.body, { childList: true, subtree: true });

  setLang(LANG);
})();
