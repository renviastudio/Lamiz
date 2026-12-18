(function () {
  const CART_KEY = "lamiz-cart";
  const ORDER_KEY = "lamiz-orders";
  const USER_KEY = "lamiz-user";

  function money(n) {
    return new Intl.NumberFormat("fa-IR").format(n) + " تومان";
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      const count = items.reduce((sum, item) => sum + item.qty, 0);
      el.textContent = new Intl.NumberFormat("fa-IR").format(count);
    });
  }

  function addToCart(id, extra) {
    const product = window.LAMIZ.products.find((item) => item.id === id);
    if (!product) return;
    const packaged = ["monin", "matcha", "tea"].includes(product.cat);
    const grind = extra && extra.grind ? extra.grind : packaged ? "بسته‌بندی" : "دانه";
    const items = getCart();
    const found = items.find((item) => item.id === id && item.grind === grind);
    if (found) found.qty += 1;
    else items.push({ id, qty: 1, grind, name: product.name, price: product.price, weight: product.weight, img: product.img });
    saveCart(items);
    toast("به سبد خرید اضافه شد");
  }

  function setQty(id, grind, qty) {
    let items = getCart();
    items = items
      .map((item) => (item.id === id && item.grind === grind ? { ...item, qty } : item))
      .filter((item) => item.qty > 0);
    saveCart(items);
  }

  function toast(message) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "fixed bottom-20 left-4 z-[80] bg-ink px-4 py-3 text-sm text-white shadow-lg lg:bottom-6";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.remove("hidden");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.add("hidden"), 1800);
  }

  function url(file) {
    const inPages = document.body.dataset.root === "../";
    if (/^(https?:|mailto:|tel:)/.test(file)) return file;
    if (file === "index.html" || file.startsWith("index.html")) {
      return (inPages ? "../" : "") + file;
    }
    return (inPages ? "" : "pages/") + file;
  }

  function asset(path) {
    const root = document.body.dataset.root || "";
    const file = String(path || "").split("/").pop();
    return root + "assets/images/" + file;
  }

  function link(href, label, page) {
    const active = document.body.dataset.page === page;
    return `<a class="dropdown-link ${active ? "bg-page" : ""}" href="${url(href)}">${label}</a>`;
  }

  function header() {
    const page = document.body.dataset.page;
    const item = (href, label, id) =>
      `<a class="nav-link ${page === id ? "text-lamiz" : ""}" href="${url(href)}">${label}</a>`;

    const mobileLink = (file, label) =>
      `<a class="block px-3 py-3 hover:bg-page" href="${url(file)}">${label}</a>`;

    return `
      <header class="sticky top-0 z-50 bg-black">
        <div class="mx-auto flex h-[72px] max-w-[1200px] items-center gap-3 px-3 sm:h-[78px] sm:gap-4 sm:px-4 xl:h-[93px] xl:gap-5">
          <a href="${url("index.html")}" class="shrink-0" aria-label="قهوه لمیز">
            <img src="${asset("Lamiz-logo.webp")}" alt="لوگو قهوه لمیز" class="h-12 w-12 bg-black object-cover sm:h-14 sm:w-14 xl:h-[73px] xl:w-[73px]" />
          </a>
          <nav class="hidden min-w-0 items-center gap-3 xl:flex 2xl:gap-5" aria-label="منوی اصلی">
            <div class="group relative">
              <a class="nav-link ${page === "shop" ? "text-lamiz" : ""}" href="${url("shop.html")}">فروشگاه محصولات</a>
              <div class="dropdown-panel pointer-events-none start-0 group-hover:pointer-events-auto">
                ${window.LAMIZ.categories
                  .filter((cat) => cat.id !== "all")
                  .map((cat) => link(`shop.html?cat=${cat.id}`, cat.name, "shop"))
                  .join("")}
              </div>
            </div>
            ${item("branches.html", "شعبه‌های قهوه لمیز", "branches")}
            ${item("menu.html", "منو قهوه لمیز", "menu")}
            ${item("employment.html", "درخواست همکاری", "employment")}
            ${item("snapp.html", "سفارش از اسنپ‌فود", "snapp")}
            <div class="group relative">
              <a class="nav-link ${page === "contact" ? "text-lamiz" : ""}" href="${url("contact.html")}">تماس با ما</a>
              <div class="dropdown-panel pointer-events-none start-0 group-hover:pointer-events-auto">
                ${link("contact.html", "ارتباط با ما", "contact")}
                ${link("about.html", "درباره ما", "about")}
              </div>
            </div>
            <div class="group relative">
              <button class="nav-link" type="button">سایر</button>
              <div class="dropdown-panel pointer-events-none end-0 group-hover:pointer-events-auto">
                ${link("little-barista.html", "باریستای کوچک لمیز", "little")}
                ${link("refund.html", "سیاست مرجوعی و عودت", "refund")}
                ${link("feedback.html", "انتقادات و پیشنهادات", "feedback")}
                ${link("employment.html", "مدارک استخدامی", "employment")}
                ${link("privacy.html", "قوانین و مقررات", "privacy")}
                ${link("faq.html", "سوالات متداول", "faq")}
                ${link("articles.html", "مقالات", "articles")}
              </div>
            </div>
          </nav>
          <a href="${url("cart.html")}" class="ms-auto inline-flex items-center gap-2 text-sm text-white">
            <span class="relative">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6h15l-1.5 9h-12L5 3H2" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
                <circle cx="9" cy="20" r="1.4" fill="currentColor"/>
                <circle cx="18" cy="20" r="1.4" fill="currentColor"/>
              </svg>
              <span data-cart-count class="absolute -top-2 -left-2 grid h-5 min-w-5 place-items-center bg-lamiz px-1 text-[11px] font-bold text-white">۰</span>
            </span>
            <span class="hidden sm:inline">سبد خرید</span>
          </a>
          <button id="menu-toggle" class="grid h-11 w-11 place-items-center text-white xl:hidden" type="button" aria-expanded="false" aria-label="باز کردن منو">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8"/></svg>
          </button>
        </div>
      </header>
      <div id="mobile-menu" class="fixed inset-0 z-[60] hidden bg-black/70 xl:hidden">
        <div class="ms-auto flex h-dvh w-full max-w-sm flex-col bg-white text-ink">
          <div class="flex items-center justify-between border-b border-black/10 px-4 py-4">
            <strong>منو</strong>
            <button id="menu-close" class="px-3 py-2 text-sm" type="button">بستن</button>
          </div>
          <div class="flex-1 overflow-auto px-2 py-3 pb-24 text-sm">
            ${mobileLink("index.html", "خانه")}
            ${mobileLink("shop.html", "فروشگاه محصولات")}
            ${mobileLink("branches.html", "شعبه‌های قهوه لمیز")}
            ${mobileLink("menu.html", "منو قهوه لمیز")}
            ${mobileLink("employment.html", "درخواست همکاری")}
            ${mobileLink("snapp.html", "سفارش از اسنپ‌فود")}
            ${mobileLink("contact.html", "ارتباط با ما")}
            ${mobileLink("about.html", "درباره ما")}
            ${mobileLink("faq.html", "سوالات متداول")}
            ${mobileLink("articles.html", "مقالات")}
            ${mobileLink("tracking.html", "پیگیری سفارشات")}
            ${mobileLink("account.html", "حساب کاربری")}
          </div>
        </div>
      </div>
      <nav class="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-white/10 bg-black pb-[env(safe-area-inset-bottom)] text-center text-[11px] text-white xl:hidden" aria-label="میانبر موبایل">
        <a class="flex min-h-14 items-center justify-center" href="${url("index.html")}">خانه</a>
        <a class="flex min-h-14 items-center justify-center" href="${url("branches.html")}">شعب</a>
        <a class="flex min-h-14 items-center justify-center" href="${url("shop.html")}">فروشگاه</a>
        <a class="flex min-h-14 items-center justify-center" href="${url("cart.html")}">سبد</a>
        <a class="flex min-h-14 items-center justify-center" href="${url("account.html")}">حساب</a>
      </nav>`;
  }

  function footer() {
    const col = (title, links) => `
      <div>
        <h2 class="mb-4 text-sm font-black text-white">${title}</h2>
        <ul class="space-y-2 text-sm text-white/80">
          ${links.map(([href, label]) => `<li><a class="hover:text-lamiz" href="${url(href)}">${label}</a></li>`).join("")}
        </ul>
      </div>`;

    return `
      <footer class="bg-black text-white">
        <div class="mx-auto grid max-w-[1140px] gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:py-12 lg:grid-cols-4">
          <a href="${url("index.html")}" class="block">
            <img src="${asset("Lamiz-logo.webp")}" alt="لوگو قهوه لمیز" class="h-16 w-16 bg-black object-cover sm:h-[74px] sm:w-[74px]" />
          </a>
          ${col("دسترسی سریع", [
            ["menu.html", "منو قهوه لمیز"],
            ["branches.html", "شعبه‌های قهوه لمیز"],
            ["tracking.html", "پیگیری سفارشات"],
            ["shop.html", "فروشگاه محصولات"],
            ["articles.html", "مقالات"],
          ])}
          ${col("منوی قهوه لمیز", [
            ["about.html", "درباره ما"],
            ["contact.html", "ارتباط با ما"],
            ["faq.html", "سوالات متداول"],
            ["privacy.html", "قوانین و مقررات"],
            ["refund.html", "سیاست مرجوعی"],
          ])}
          <div>
            <h2 class="mb-4 text-center text-sm font-black md:text-start">مجوزهای قهوه لمیز</h2>
            <div class="mx-auto grid h-24 w-24 place-items-center border border-white/20 text-center text-xs leading-5 text-white/80 md:mx-0">
              نماد
              <br />اعتماد
            </div>
            <div class="mt-4 flex justify-center gap-4 text-sm md:justify-start">
              <a class="hover:text-lamiz" href="https://www.instagram.com/lamizcoffee" target="_blank" rel="noreferrer">Instagram</a>
              <a class="hover:text-lamiz" href="https://www.linkedin.com/company/lamizcoffee/" target="_blank" rel="noreferrer">Linkedin</a>
            </div>
          </div>
        </div>
        <div class="border-t border-white/10">
          <div class="mx-auto flex max-w-[1140px] flex-col gap-2 px-4 py-4 text-[11px] text-white sm:flex-row sm:items-center sm:justify-between">
            <p>© تمامی حقوق این وبسایت برای قهوه لمیز محفوظ می‌باشد.</p>
            <p>طراحی شده با 🧡 در گروه صنعتی زال ایرانیان</p>
          </div>
        </div>
      </footer>`;
  }

  function mountChrome() {
    const headerSlot = document.getElementById("chrome-header");
    const footerSlot = document.getElementById("chrome-footer");
    if (headerSlot) headerSlot.innerHTML = header();
    if (footerSlot) footerSlot.innerHTML = footer();
    saveCart(getCart());

    const menu = document.getElementById("mobile-menu");
    const toggle = document.getElementById("menu-toggle");
    const setMenu = (open) => {
      menu.classList.toggle("hidden", !open);
      toggle?.setAttribute("aria-expanded", open ? "true" : "false");
    };
    toggle?.addEventListener("click", () => setMenu(menu.classList.contains("hidden")));
    document.getElementById("menu-close")?.addEventListener("click", () => setMenu(false));
    menu?.addEventListener("click", (event) => {
      if (event.target === menu || event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });
  }

  function getOrders() {
    try {
      return JSON.parse(localStorage.getItem(ORDER_KEY)) || [];
    } catch {
      return [];
    }
  }

  window.LamizStore = {
    money,
    getCart,
    saveCart,
    addToCart,
    setQty,
    toast,
    getOrders,
    saveOrder(order) {
      const orders = getOrders();
      orders.unshift(order);
      localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
    },
    user() {
      try {
        return JSON.parse(localStorage.getItem(USER_KEY));
      } catch {
        return null;
      }
    },
    saveUser(user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    },
    url,
    asset,
  };

  document.addEventListener("DOMContentLoaded", mountChrome);
})();
