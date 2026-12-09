// Общие части всех страниц: шапка, мобильное меню, подвал, кнопка «наверх».
// Пункты меню и контакты правятся в этом файле один раз и меняются на всём сайте.
(function () {
  var data = window.LARION_DATA;

  // Если что-то нельзя сделать — всегда говорим почему (просьба Леры): короткое сообщение внизу экрана.
  // LarionSay('Больше нет в наличии') — из любого скрипта сайта.
  var sayBox = null, sayTimer = 0;
  window.LarionSay = function (text) {
    if (!sayBox) {
      sayBox = document.createElement('div');
      sayBox.className = 'say';
      sayBox.setAttribute('role', 'status');
      document.body.appendChild(sayBox);
    }
    sayBox.textContent = text;
    sayBox.classList.add('is-on');
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { sayBox.classList.remove('is-on'); }, 3200);
  };

  // Выделяли текст в окошке и отпустили мышь за его краем — браузер шлёт «клик» по фону, и окошко закрывалось.
  // Такой клик (нажали на одном элементе, отпустили на его родителе) гасим для всех окошек сайта.
  var downOn = null;
  document.addEventListener('mousedown', function (e) { downOn = e.target; }, true);
  document.addEventListener('click', function (e) {
    var t = e.target, d = downOn;
    downOn = null;
    if (e.detail && d && t !== d && t.contains && t.contains(d) &&
      !t.closest('a, button, label, input, select, textarea, summary, [role="button"]')) { e.stopPropagation(); e.preventDefault(); }
  }, true);

  var CONTACTS = {
    email: 'demo@example.invalid',
    telegram: '#demo-contact',
    vk: '#demo-contact',
    // куда писать после заказа: личные сообщения группы ВК и телеграм
    vkChat: '#demo-contact',
    telegramChat: '#demo-contact'
  };
  window.LARION_CONTACTS = CONTACTS;

  // data-todo: на исходном сайте у этих пунктов нет адреса. Укажите href и уберите атрибут.
  var NAV = [
    { title: 'Конструктор', href: 'constructor.html' },
    { title: 'Своя жабка', href: 'preorder.html' },
    { title: 'Обо мне', href: 'index.html#about' },
    { title: 'Галерея', href: 'gallery.html' },
    { title: 'Доставка и оплата', href: 'dostavka.html' },
    { title: 'Контакты', href: 'index.html#contacts' }
  ];

  function catUrl(slug) { return 'catalog.html?cat=' + slug; }
  function navLink(item) {
    return '<a href="' + item.href + '"' + (item.todo ? ' data-todo' : '') + '>' + item.title + '</a>';
  }
  var navHtml = NAV.map(navLink).join('');

  var CART_ICON = '<img class="cart-btn__ico" src="assets/icons/cart-frog.png" alt="" width="32" height="32">'; // жабка в корзинке от Леры

  var header = document.getElementById('site-header');
  header.innerHTML =
    '<header class="header">' +
      '<a class="header__logo" href="index.html" aria-label="larion, на главную"><img src="assets/icons/logo.svg" alt="larion"></a>' +
      '<nav class="header__nav" aria-label="Основное меню">' +
        '<a href="catalog.html" data-submenu-toggle>Каталог</a>' +
        navHtml +
      '</nav>' +
      '<div class="header__actions">' +
        '<button class="cart-btn" type="button" data-cart-open aria-label="Корзина">' + CART_ICON + '<span class="cart-btn__label">Корзина</span>' +
          '<span class="cart-btn__count" data-cart-count aria-live="polite" hidden>0</span></button>' +
        '<button class="burger" type="button" data-drawer-open aria-label="Навигационное меню"><span></span><span></span><span></span></button>' +
      '</div>' +
    '<div class="submenu" data-submenu>' +
      data.categories.map(function (c) {
        return '<a href="' + catUrl(c.slug) + '"><img src="' + c.menuIcon + '" alt="">' + c.title + '</a>';
      }).join('') +
    '</div></header>' +
    '<div class="drawer" data-drawer>' +
      '<div class="drawer__shade" data-drawer-close></div>' +
      '<div class="drawer__panel" role="dialog" aria-labelledby="drawer-title">' +
        '<button class="drawer__close" type="button" data-drawer-close aria-label="Закрыть">Закрыть</button>' +
        '<h2 class="drawer__title" id="drawer-title">Меню</h2>' +
        '<nav class="drawer__nav">' +
          '<button class="nav-toggle" type="button" data-drawer-sub aria-expanded="false">Каталог</button>' +
          '<div class="drawer__sub" data-drawer-subpanel>' +
            // с иконками разделов, как в подменю на компьютере (заметка Леры)
            '<a href="catalog.html"><span class="cats__all">' + data.categories.slice(0, 4).map(function (c) { return '<img src="' + (c.menuIcon || c.image) + '" alt="">'; }).join('') + '</span>все товары</a>' +
            data.categories.map(function (c) { return '<a href="' + catUrl(c.slug) + '"><img src="' + (c.menuIcon || c.image) + '" alt="">' + c.title + '</a>'; }).join('') +
          '</div>' +
          navHtml +
        '</nav>' +
        '<img class="drawer__sticker" src="assets/img/stickers/flower.png" alt="" loading="lazy">' +
      '</div>' +
    '</div>';

  var footer = document.getElementById('site-footer');
  footer.innerHTML =
    '<footer class="footer">' +
      '<div class="footer__cols">' +
        '<div class="footer__col"><a href="catalog.html">Каталог</a>' + navHtml + '</div>' +
        '<div class="footer__col">' +
          data.categories.map(function (c) { return '<a href="' + catUrl(c.slug) + '">' + c.title + '</a>'; }).join('') +
        '</div>' +
        '<div class="footer__col">' +
          '<a href="mailto:' + CONTACTS.email + '">' + CONTACTS.email + '</a>' +
          '<a href="' + CONTACTS.telegram + '" target="_blank" rel="noopener">Телеграм</a>' +
          '<a href="' + CONTACTS.vk + '" target="_blank" rel="noopener">ВКонтакте</a>' +
        '</div>' +
      '</div>' +
      '<div class="footer__frog-wrap">' +
        '<svg class="footer-frog" data-footer-frog viewBox="0 0 308 306" width="132" height="131" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Жабка с ромашкой — нажмите на цветочек, чтобы поменять его цвет">' +
          '<g clip-path="url(#footer-frog-clip)">' +
            '<path d="M170.821 161.126H137.432C128.923 161.126 122.393 153.928 119.048 146.104C100.872 103.592 5.64258 108.449 5.64258 172.558V228.023C5.64258 271.163 38.5126 301.977 77.0301 301.977H234.181C278.862 301.977 301.708 265 301.708 228.023V171.018C301.708 107.231 208.163 105.846 189.459 146.172C185.879 153.892 179.33 161.126 170.821 161.126Z" fill="#B0B96E" stroke="#2A2A2A" stroke-width="9.24419"/>' +
            '<circle cx="152.528" cy="288.767" r="112.471" fill="#F5EEE3"/>' +
            '<path d="M155 91V127V163" stroke="#2A2A2A" stroke-width="9.24"/>' +
            '<path d="M185.559 197.268C171.688 212.968 141.771 214.306 123.897 196.382C111.792 190.859 103.547 190.126 90.9036 195.129L123.728 156.374L182.346 156.622L217.241 197.267C204.694 190.876 196.388 191.393 185.559 197.268Z" fill="#B0B96E"/>' +
            '<path d="M170.821 161.126H137.432C128.923 161.126 122.393 153.928 119.048 146.104C100.872 103.592 5.64258 108.449 5.64258 172.558V228.023C5.64258 271.163 38.5126 301.977 77.0301 301.977H234.181C278.862 301.977 301.708 265 301.708 228.023V171.018C301.708 107.231 208.163 105.846 189.459 146.172C185.879 153.892 179.33 161.126 170.821 161.126Z" stroke="#2A2A2A" stroke-width="9.24419"/>' +
            '<path d="M66.3524 154.071C72.8553 154.071 78.0998 155.648 84.1925 157.28C97.4766 164.12 105.563 167.991 109.082 183.356C110.447 190.205 109.243 197.372 108.603 204.217C108.031 210.323 99.3183 222.188 94.9952 226.206C79.0052 241.068 45.2674 242.705 29.4253 223.072C22.8639 214.941 24.6141 199.621 25.7326 190.265C26.8183 181.184 32.6229 173.683 38.2494 166.552C44.5934 158.511 55.6516 154.071 66.3524 154.071Z" fill="white" stroke="#2A2A2A" stroke-width="9.24419" stroke-linecap="round"/>' +
            '<g class="footer-frog__pupil" data-pupil="73,193"><path d="M52.84 183.795C57.1123 175.82 62.6733 170.233 72.6564 170.233L84.3995 173.247C93.2683 180.328 94.6897 184.973 94.6897 196.925C94.6897 202.604 91.2039 209.295 87.3485 213.252C83.4707 217.233 72.3678 215.764 67.2281 215.764C62.3283 215.764 59.823 212.835 55.7756 210.164C50.6534 201.694 50.9645 195.026 52.84 183.795Z" fill="#2A2A2A" stroke="#2A2A2A" stroke-width="7.19005" stroke-linecap="round"/></g>' +
            '<path d="M241.782 154.071C235.279 154.071 230.035 155.648 223.942 157.28C210.658 164.12 202.572 167.991 199.052 183.356C197.688 190.205 198.892 197.372 199.532 204.217C200.103 210.323 208.816 222.188 213.14 226.206C229.13 241.068 262.867 242.705 278.709 223.072C285.271 214.941 283.521 199.621 282.402 190.265C281.317 181.184 275.512 173.683 269.885 166.552C263.541 158.511 252.483 154.071 241.782 154.071Z" fill="white" stroke="#2A2A2A" stroke-width="9.24419" stroke-linecap="round"/>' +
            '<g class="footer-frog__pupil" data-pupil="235,190"><path d="M255.066 181.1C250.794 173.125 245.233 167.539 235.25 167.539L223.507 170.552C214.638 177.633 213.217 182.278 213.217 194.23C213.217 199.909 216.702 206.6 220.558 210.558C224.436 214.538 235.538 213.07 240.678 213.07C245.578 213.07 248.083 210.14 252.131 207.469C257.253 199 256.942 192.331 255.066 181.1Z" fill="#2A2A2A" stroke="#2A2A2A" stroke-width="7.19005" stroke-linecap="round"/></g>' +
            '<path d="M143.217 184.262V185.122" stroke="#2A2A2A" stroke-width="10.7755" stroke-linecap="round"/>' +
            '<path d="M165.295 184.262V185.122" stroke="#2A2A2A" stroke-width="10.7755" stroke-linecap="round"/>' +
            '<path d="M131.054 201.212C144.527 214.681 167.42 213.334 178.2 201.212" stroke="#2A2A2A" stroke-width="9.24419" stroke-linecap="round"/>' +
            '<g class="footer-frog__flower" data-frog-flower style="cursor:pointer">' +
              '<title>Нажмите на цветочек</title>' +
              '<mask id="footer-frog-mask" fill="white"><path d="M154.534 11C168.717 11.0002 180.257 22.3109 180.629 36.4043C183.78 35.0553 187.25 34.3086 190.895 34.3086C205.312 34.3086 217 45.9958 217 60.4131C217 72.388 208.936 82.4779 197.943 85.5537C201.606 89.6508 203.947 94.4686 203.947 99.5713C203.947 113.989 192.259 125.677 177.842 125.677C168.012 125.677 159.453 120.242 155 112.215C150.547 120.242 141.988 125.677 132.158 125.677C117.741 125.677 106.053 113.989 106.053 99.5713C106.053 94.5914 108.893 89.8818 113.206 85.8496C101.63 83.1756 93 72.8019 93 60.4131C93.0002 45.9958 104.688 34.3086 119.105 34.3086C122.399 34.3086 125.55 34.9199 128.452 36.0332C129.014 22.1128 140.476 11 154.534 11Z"/></mask>' +
              '<path class="footer-frog__petals" d="M154.534 11C168.717 11.0002 180.257 22.3109 180.629 36.4043C183.78 35.0553 187.25 34.3086 190.895 34.3086C205.312 34.3086 217 45.9958 217 60.4131C217 72.388 208.936 82.4779 197.943 85.5537C201.606 89.6508 203.947 94.4686 203.947 99.5713C203.947 113.989 192.259 125.677 177.842 125.677C168.012 125.677 159.453 120.242 155 112.215C150.547 120.242 141.988 125.677 132.158 125.677C117.741 125.677 106.053 113.989 106.053 99.5713C106.053 94.5914 108.893 89.8818 113.206 85.8496C101.63 83.1756 93 72.8019 93 60.4131C93.0002 45.9958 104.688 34.3086 119.105 34.3086C122.399 34.3086 125.55 34.9199 128.452 36.0332C129.014 22.1128 140.476 11 154.534 11Z" fill="#F5EEE3"/>' +
              '<path d="M154.534 11L154.534 2.38526H154.534V11ZM180.629 36.4043L172.017 36.6313L172.352 49.3192L184.019 44.3237L180.629 36.4043ZM190.895 34.3086V25.6939H190.894L190.895 34.3086ZM217 60.4131H225.615V60.4129L217 60.4131ZM197.943 85.5537L195.622 77.2576L182.303 80.9841L191.521 91.2952L197.943 85.5537ZM203.947 99.5713H212.562V99.5712L203.947 99.5713ZM177.842 125.677L177.842 134.291H177.842V125.677ZM155 112.215L162.533 108.036L155 94.455L147.467 108.036L155 112.215ZM132.158 125.677V134.291H132.158L132.158 125.677ZM106.053 99.5713L97.438 99.5712V99.5713H106.053ZM113.206 85.8496L119.089 92.1424L130.904 81.0962L115.145 77.4559L113.206 85.8496ZM93 60.4131L84.3853 60.4129V60.4131H93ZM119.105 34.3086L119.106 25.6939H119.105V34.3086ZM128.452 36.0332L125.367 44.0764L136.575 48.3762L137.06 36.3809L128.452 36.0332ZM154.534 11L154.534 19.6147C164.035 19.6149 171.768 27.1928 172.017 36.6313L180.629 36.4043L189.241 36.1773C188.746 17.429 173.399 2.38551 154.534 2.38526L154.534 11ZM180.629 36.4043L184.019 44.3237C186.118 43.4252 188.436 42.9233 190.895 42.9233L190.895 34.3086L190.894 25.6939C186.063 25.6939 181.441 26.6853 177.238 28.4849L180.629 36.4043ZM190.895 34.3086V42.9233C200.554 42.9233 208.385 50.7538 208.385 60.4132L217 60.4131L225.615 60.4129C225.614 41.2377 210.069 25.6939 190.895 25.6939V34.3086ZM217 60.4131H208.385C208.385 68.4229 202.993 75.1954 195.622 77.2576L197.943 85.5537L200.265 93.8498C214.88 89.7605 225.615 76.3531 225.615 60.4131H217ZM197.943 85.5537L191.521 91.2952C194.23 94.3254 195.333 97.1859 195.333 99.5714L203.947 99.5713L212.562 99.5712C212.562 91.7514 208.982 84.9763 204.366 79.8122L197.943 85.5537ZM203.947 99.5713H195.333C195.333 109.231 187.502 117.062 177.842 117.062V125.677V134.291C197.017 134.291 212.562 118.747 212.562 99.5713H203.947ZM177.842 125.677L177.842 117.062C171.269 117.062 165.53 113.438 162.533 108.036L155 112.215L147.467 116.394C153.376 127.046 164.755 134.291 177.842 134.291L177.842 125.677ZM155 112.215L147.467 108.036C144.47 113.438 138.731 117.062 132.158 117.062L132.158 125.677L132.158 134.291C145.245 134.291 156.624 127.046 162.533 116.394L155 112.215ZM132.158 125.677V117.062C122.498 117.062 114.667 109.231 114.667 99.5713H106.053H97.438C97.438 118.747 112.983 134.291 132.158 134.291V125.677ZM106.053 99.5713L114.667 99.5714C114.667 97.959 115.641 95.3667 119.089 92.1424L113.206 85.8496L107.323 79.5568C102.146 84.3969 97.4381 91.2238 97.438 99.5712L106.053 99.5713ZM113.206 85.8496L115.145 77.4559C107.39 75.6646 101.615 68.7028 101.615 60.4131H93H84.3853C84.3853 76.9009 95.8697 90.6866 111.267 94.2433L113.206 85.8496ZM93 60.4131L101.615 60.4132C101.615 50.7538 109.446 42.9233 119.105 42.9233V34.3086V25.6939C99.9306 25.6939 84.3856 41.2377 84.3853 60.4129L93 60.4131ZM119.105 34.3086L119.105 42.9233C121.326 42.9233 123.432 43.3341 125.367 44.0764L128.452 36.0332L131.538 27.99C127.669 26.5057 123.473 25.6939 119.106 25.6939L119.105 34.3086ZM128.452 36.0332L137.06 36.3809C137.436 27.0597 145.118 19.6147 154.534 19.6147V11V2.38526C135.834 2.38526 120.593 17.1659 119.844 35.6855L128.452 36.0332Z" fill="#2A2A2A" mask="url(#footer-frog-mask)"/>' +
              '<circle cx="155.5" cy="70.5" r="18.5" fill="#FFC25F"/>' +
            '</g>' +
          '</g>' +
          '<defs><clipPath id="footer-frog-clip"><rect width="308" height="306" rx="73.9535" fill="white"/></clipPath></defs>' +
        '</svg>' +
      '</div>' +
      '<div class="footer__legal">' +
        '<img class="logo" src="assets/icons/logo.svg" alt="larion">' +
        '<div>СЗ Илларионова Валерия Юрьевна</div>' +
        '<div>ИНН 000000000000</div>' +
        '<a href="privacy.html">Политика конфиденциальности</a>' +
        '<a href="soglasie.html">Согласие на обработку данных</a>' +
        '<a href="oferta.html">Публичная оферта</a>' +
        '<div class="footer__copy"><span aria-hidden="true">©</span> larion 2026</div>' +
      '</div>' +
    '</footer>' +
    '<button class="to-top" type="button" data-to-top aria-label="Наверх"></button>';

  // Интерактивная жабка в футере (только для ПК/ноутов с курсором): следит зрачками и меняет цвет ромашки по клику
  var frogSvg = footer.querySelector('[data-footer-frog]');
  if (frogSvg) {
    var pupils = frogSvg.querySelectorAll('[data-pupil]');
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.addEventListener('pointermove', function (e) {
        var rect = frogSvg.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var sx = 308 / rect.width, sy = 306 / rect.height;
        var mx = (e.clientX - rect.left) * sx;
        var my = (e.clientY - rect.top) * sy;
        pupils.forEach(function (g) {
          var base = g.getAttribute('data-pupil').split(',');
          var cx = +base[0], cy = +base[1];
          var dx = mx - cx, dy = my - cy;
          var dist = Math.hypot(dx, dy) || 1;
          var max = 10;
          var move = Math.min(max, dist / 26);
          g.setAttribute('transform', 'translate(' + (dx / dist * move).toFixed(2) + ',' + (dy / dist * move).toFixed(2) + ')');
        });
      }, { passive: true });
    }
    var flowerEl = frogSvg.querySelector('[data-frog-flower]');
    var petals = frogSvg.querySelector('.footer-frog__petals');
    var palette = ['#F5EEE3', '#b7dcf4', '#f6c2d4', '#d4c1f4']; // кремовый, пастельный голубой, розовый, фиолетовый
    var colorIdx = 0;
    if (flowerEl && petals) {
      flowerEl.addEventListener('click', function () {
        colorIdx = (colorIdx + 1) % palette.length;
        petals.setAttribute('fill', palette[colorIdx]);
      });
    }
  }

  // Ссылки без адреса никуда не ведут, как и на исходном сайте.
  document.addEventListener('click', function (e) {
    var todo = e.target.closest('[data-todo]');
    if (todo) e.preventDefault();
  });

  // Текущая страница в меню — жирнее (товар считается каталогом)
  var here = (location.pathname.split('/').pop() || 'index.html').replace(/^product\.html$/, 'catalog.html');
  if (here !== 'index.html') header.querySelectorAll('.header__nav > a, .drawer__nav > a').forEach(function (a) {
    if ((a.getAttribute('href') || '').split(/[?#]/)[0] === here) a.setAttribute('aria-current', 'page');
  });

  // Выпадающее меню каталога
  var toggle = header.querySelector('[data-submenu-toggle]');
  var submenu = header.querySelector('[data-submenu]');
  var closeTimer;
  function setSubmenu(open) {
    clearTimeout(closeTimer);
    submenu.classList.toggle('is-open', open);
    if (open) {
      var r = toggle.getBoundingClientRect();
      var w = submenu.offsetWidth;
      submenu.style.left = Math.max(12, Math.min(r.left - 40, window.innerWidth - w - 12)) + 'px';
    }
  }
  function closeSoon() { closeTimer = setTimeout(function () { setSubmenu(false); }, 180); }
  // Клик ведёт в каталог, а наведение показывает список категорий.
  toggle.addEventListener('mouseenter', function () { setSubmenu(true); });
  toggle.addEventListener('mouseleave', closeSoon);
  submenu.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
  submenu.addEventListener('mouseleave', closeSoon);

  // Мобильное меню
  var drawer = header.querySelector('[data-drawer]');
  function setDrawer(open) {
    drawer.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
  }
  header.querySelector('[data-drawer-open]').addEventListener('click', function () { setDrawer(true); });
  drawer.addEventListener('click', function (e) {
    if (e.target.closest('[data-drawer-close]')) setDrawer(false);
    var a = e.target.closest('a');
    if (a && !a.hasAttribute('data-todo')) setDrawer(false);
  });
  var subBtn = header.querySelector('[data-drawer-sub]');
  var subPanel = header.querySelector('[data-drawer-subpanel]');
  subBtn.addEventListener('click', function () {
    var open = subPanel.classList.toggle('is-open');
    subBtn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { setSubmenu(false); setDrawer(false); }
  });

  // Кнопка «наверх»
  var toTop = footer.querySelector('[data-to-top]');
  function onScroll() { toTop.classList.toggle('is-visible', window.scrollY > 600); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  window.LARION_CONTACTS = CONTACTS;

  // Неразрывные пробелы по правилам вёрстки: ₽ и единицы не отрываются от числа, «1 600» не рвётся,
  // короткие слова (в, и, с, на…) не остаются в конце строки, тире не переносится в начало строки.
  // Работает на всём, что есть на странице, и на всём, что появляется потом (корзина, карточки, попапы).
  var NB = ' ';
  var SHORT = /(^|[\s(«"„ ])(в|во|и|а|с|со|к|ко|у|о|об|от|до|на|по|за|из|не|ни|но|для|без|под|над|при|про|я|мы|вы|он|она|оно|они|это|как|что|или|же|ли|бы|её|ее|их|мой|моя|мне|все|всё|так|уже|еще|ещё) /gi;
  function typo(s) {
    var t = s
      .replace(/(\d) (?=\d{3}(\D|$))/g, '$1' + NB)
      .replace(/(\d) (₽|руб|см|мм|мл|гр|г|кг|шт|%|°)/g, '$1' + NB + '$2')
      .replace(/ (—|–) /g, NB + '$1 ');
    var prev;
    do { prev = t; t = t.replace(SHORT, '$1$2' + NB); } while (t !== prev);
    return t;
  }
  var SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|CODE|PRE)$/;
  function typoNode(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      var p = root.parentNode;
      if (p && !SKIP.test(p.nodeName) && !p.isContentEditable) {
        var v = typo(root.nodeValue);
        if (v !== root.nodeValue) root.nodeValue = v;
      }
      return;
    }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName)) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false), n, list = [];
    while ((n = walker.nextNode())) list.push(n);
    list.forEach(typoNode);
  }
  typoNode(document.body);
  if (window.MutationObserver) {
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === 'characterData') typoNode(r.target);
        else [].forEach.call(r.addedNodes, typoNode);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

})();
