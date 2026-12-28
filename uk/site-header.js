/*
 * Shared Rayforge header.
 *
 * One implementation for the website and the shop:
 *  - the website's Docusaurus navbar renders this component (SSR + hydration);
 *  - the shop mounts it from /site-header.js with /site-nav.json and
 *    /site-header.css served by the website.
 *
 * The header is plain data-driven markup; no framework is required in the host.
 */

const PATREON_IMAGE =
  'https://c5.patreon.com/external/logo/become_a_patron_button.png';

const ICON_MENU =
  '<svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true"><path d="M4 7h22M4 15h22M4 23h22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

const ICON_EXTERNAL =
  '<svg class="rfh__ext" viewBox="0 0 24 24" width="13.5" height="13.5" aria-hidden="true"><path fill="currentColor" d="M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/></svg>';

const ICON_LANGUAGE =
  '<svg class="rfh__locale-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>';

const ICON_SUN =
  '<svg class="rfh__theme-icon rfh__theme-icon--light" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12,9c1.65,0,3,1.35,3,3s-1.35,3-3,3s-3-1.35-3-3S10.35,9,12,9 M12,7c-2.76,0-5,2.24-5,5s2.24,5,5,5s5-2.24,5-5 S14.76,7,12,7L12,7z M2,13l2,0c0.55,0,1-0.45,1-1s-0.45-1-1-1l-2,0c-0.55,0-1,0.45-1,1S1.45,13,2,13z M20,13l2,0c0.55,0,1-0.45,1-1 s-0.45-1-1-1l-2,0c-0.55,0-1,0.45-1,1S19.45,13,20,13z M11,2v2c0,0.55,0.45,1,1,1s1-0.45,1-1V2c0-0.55-0.45-1-1-1S11,1.45,11,2z M11,20v2c0,0.55,0.45,1,1,1s1-0.45,1-1v-2c0-0.55-0.45-1-1-1C11.45,19,11,19.45,11,20z M5.99,4.58c-0.39-0.39-1.03-0.39-1.41,0 c-0.39,0.39-0.39,1.03,0,1.41l1.06,1.06c0.39,0.39,1.03,0.39,1.41,0s0.39-1.03,0-1.41L5.99,4.58z M18.36,16.95 c-0.39-0.39-1.03-0.39-1.41,0c-0.39,0.39-0.39,1.03,0,1.41l1.06,1.06c0.39,0.39,1.03,0.39,1.41,0c0.39-0.39,0.39-1.03,0-1.41 L18.36,16.95z M19.42,5.99c0.39-0.39,0.39-1.03,0-1.41c-0.39-0.39-1.03-0.39-1.41,0l-1.06,1.06c-0.39,0.39-0.39,1.03,0,1.41 s1.03,0.39,1.41,0L19.42,5.99z M7.05,18.36c0.39-0.39,0.39-1.03,0-1.41c-0.39-0.39-1.03-0.39-1.41,0l-1.06,1.06 c-0.39,0.39-0.39,1.03,0,1.41s1.03,0.39,1.41,0L7.05,18.36z"/></svg>';

const ICON_MOON =
  '<svg class="rfh__theme-icon rfh__theme-icon--dark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M9.37,5.51C9.19,6.15,9.1,6.82,9.1,7.5c0,4.08,3.32,7.4,7.4,7.4c0.68,0,1.35-0.09,1.99-0.27C17.45,17.19,14.93,19,12,19 c-3.86,0-7-3.14-7-7C5,9.07,6.81,6.55,9.37,5.51z M12,3c-4.97,0-9,4.03-9,9s4.03,9,9,9s9-4.03,9-9c0-0.46-0.04-0.92-0.1-1.36 c-0.98,1.37-2.58,2.26-4.4,2.26c-2.98,0-5.4-2.42-5.4-5.4c0-1.81,0.89-3.42,2.26-4.4C12.92,3.04,12.46,3,12,3L12,3z"/></svg>';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeBase(baseUrl) {
  const value = String(baseUrl || '/');
  const withLeading = value.startsWith('/') ? value : `/${value}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function normalizeOptions(options = {}) {
  const localeBaseUrl = normalizeBase(options.localeBaseUrl);
  const standalone = Boolean(options.standalone);
  const availableLocales = Array.isArray(options.availableLocales)
    ? options.availableLocales.map((code) => String(code).trim()).filter(Boolean)
    : null;
  return {
    host: options.host || (standalone ? 'shop' : 'site'),
    standalone,
    localeBaseUrl,
    locale: options.locale || 'en',
    defaultLocale: options.defaultLocale || 'en',
    shopLocale: options.shopLocale || null,
    availableLocales,
    pathname: options.pathname || '/',
    search: options.search || '',
    hash: options.hash || '',
    showThemeToggle: options.showThemeToggle !== false,
    navigate: typeof options.navigate === 'function' ? options.navigate : null,
    onToggleTheme:
      typeof options.onToggleTheme === 'function' ? options.onToggleTheme : null,
    onToggleMobileMenu:
      typeof options.onToggleMobileMenu === 'function'
        ? options.onToggleMobileMenu
        : null,
    mobileMenuOpen: Boolean(options.mobileMenuOpen),
  };
}

function resolveItemHref(item, options) {
  const href = String(item.href || '');
  if (!href) {
    return '';
  }
  if (item.external || /^https?:\/\//i.test(href)) {
    return href;
  }
  if (item.shop) {
    // Carry the site's active language into the storefront so the shop matches
    // the language the visitor was browsing the site in.
    if (
      options.host === 'site' &&
      options.locale &&
      options.locale !== options.defaultLocale
    ) {
      const separator = href.includes('?') ? '&' : '?';
      const shopLocale =
        options.shopLocale || options.locale.replace(/-/g, '_');
      return `${href}${separator}locale=${encodeURIComponent(shopLocale)}`;
    }
    return href;
  }
  const base = options.localeBaseUrl;
  if (base === '/') {
    return href.startsWith('/') ? href : `/${href}`;
  }
  return base.replace(/\/$/, '') + (href.startsWith('/') ? href : `/${href}`);
}

function resolveBrandHref(href, options) {
  const value = String(href || '/');
  if (/^https?:\/\//i.test(value)) {
    return value;
  }
  return resolveItemHref({ href: value }, options);
}

function normalizeLocaleCode(code) {
  return String(code || '').replace(/-/g, '_').toLowerCase();
}

function localeShopCode(locale) {
  if (locale && locale.shop) {
    return locale.shop;
  }
  return String((locale && locale.code) || '').replace(/-/g, '_');
}

function findLocaleEntry(code, data) {
  const locales = Array.isArray(data && data.locales) ? data.locales : [];
  const target = normalizeLocaleCode(code);
  return locales.find(
    (locale) =>
      normalizeLocaleCode(locale.code) === target ||
      normalizeLocaleCode(localeShopCode(locale)) === target,
  );
}

export function localizedItemLabel(item, locale) {
  const labels = item && item.labels ? item.labels : null;
  if (labels) {
    if (labels[locale]) {
      return labels[locale];
    }
    const target = normalizeLocaleCode(locale);
    for (const [code, value] of Object.entries(labels)) {
      if (normalizeLocaleCode(code) === target) {
        return value;
      }
    }
  }
  return String((item && item.label) || '');
}

function uiText(data, key, locale, fallback) {
  const strings = data && data.ui ? data.ui[key] : null;
  if (strings) {
    if (strings[locale]) {
      return strings[locale];
    }
    const target = normalizeLocaleCode(locale);
    for (const [code, value] of Object.entries(strings)) {
      if (normalizeLocaleCode(code) === target) {
        return value;
      }
    }
  }
  return fallback;
}

function rememberLocale(code, data) {
  const entry = data ? findLocaleEntry(code, data) : null;
  const normalized = normalizeLocaleCode(
    entry ? localeShopCode(entry) : code,
  );
  if (!normalized) {
    return;
  }
  try {
    window.localStorage.setItem('rfh-locale', normalized);
  } catch {
    /* ignore storage errors */
  }
}

function localesFor(data, options) {
  const locales = Array.isArray(data.locales) ? data.locales : [];
  if (!options.availableLocales || options.availableLocales.length === 0) {
    return locales;
  }
  const available = new Set(
    options.availableLocales.map((code) => normalizeLocaleCode(code)),
  );
  return locales.filter(
    (locale) =>
      available.has(normalizeLocaleCode(locale.code)) ||
      available.has(normalizeLocaleCode(localeShopCode(locale))),
  );
}

function localeFor(code, data, options = { availableLocales: null }) {
  const locales = localesFor(data, options);
  const target = normalizeLocaleCode(code);
  return (
    locales.find(
      (locale) =>
        normalizeLocaleCode(locale.code) === target ||
        normalizeLocaleCode(localeShopCode(locale)) === target,
    ) ||
    locales[0] || { code: 'en', label: 'English', href: '/' }
  );
}

function localizedLocaleHref(locale, options) {
  if (options.host !== 'site') {
    // Bagisto selects its storefront locale from ?locale=<code> on the current
    // URL and remembers it in the session, so switching stays on the page.
    const params = new URLSearchParams(options.search || '');
    params.set('locale', localeShopCode(locale));
    const query = params.toString();
    return `${options.pathname || '/'}${query ? `?${query}` : ''}${options.hash || ''}`;
  }
  const targetBase = normalizeBase(locale.href || '/');
  const currentBase = options.localeBaseUrl;
  let rest = options.pathname || '/';
  if (currentBase !== '/') {
    if (rest === currentBase.slice(0, -1)) {
      rest = '/';
    } else if (rest.startsWith(currentBase)) {
      rest = `/${rest.slice(currentBase.length)}`;
    }
  }
  if (rest === '/' || rest === '') {
    return targetBase;
  }
  return (targetBase === '/' ? '' : targetBase.slice(0, -1)) + rest;
}

function itemIsActive(item, options) {
  if (item.external || !options.pathname) {
    return false;
  }
  const pathname = options.pathname;
  if (item.shop) {
    return pathname === '/shop' || pathname.startsWith('/shop/');
  }
  if (item.type) {
    return false;
  }
  const href = resolveItemHref(item, options);
  const clean = href.replace(/\/+$/, '') || '/';
  return pathname === clean || pathname.startsWith(`${clean}/`);
}

function linkClasses(item, options, baseClass) {
  const classes = [baseClass];
  if (itemIsActive(item, options)) {
    classes.push(`${baseClass}--active`);
  }
  if (item.className === 'navbar__discussions') {
    classes.push('rfh__link--discussions');
  }
  return classes.join(' ');
}

function renderAnchor(item, options, baseClass) {
  const href = resolveItemHref(item, options);
  if (!href) {
    return '';
  }
  const active = itemIsActive(item, options);
  const attrs = [
    `class="${linkClasses(item, options, baseClass)}"`,
    `href="${escapeHtml(href)}"`,
    `data-rfh-href="${escapeHtml(item.href || '')}"`,
    active ? 'aria-current="page"' : '',
    item.shop ? 'data-rfh-shop="true"' : '',
    item.feature ? `data-rfh-feature="${escapeHtml(item.feature)}"` : '',
    item.external ? 'target="_blank" rel="noopener noreferrer"' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const icon = item.external && item.presentation !== 'patreon' ? ICON_EXTERNAL : '';
  const label = localizedItemLabel(item, options.locale);
  return `<a ${attrs}><span class="rfh__label">${escapeHtml(label)}</span>${icon}</a>`;
}

function renderLocale(data, options) {
  const locales = localesFor(data, options);
  if (locales.length === 0) {
    return '';
  }
  const current = localeFor(options.locale, data, options);
  const items = locales
    .map((locale) => {
      const active =
        normalizeLocaleCode(locale.code) === normalizeLocaleCode(current.code);
      const href = localizedLocaleHref(locale, options);
      const classes = `rfh__locale-link${active ? ' rfh__locale-link--active' : ''}`;
      return `<li><a class="${classes}" data-rfh-locale="${escapeHtml(locale.code)}" data-rfh-locale-href="${escapeHtml(locale.href || '/')}" href="${escapeHtml(href)}" lang="${escapeHtml(locale.code)}">${escapeHtml(locale.label)}</a></li>`;
    })
    .join('');
  return `<div class="rfh__locale"><button type="button" class="rfh__link rfh__locale-toggle" aria-haspopup="true" aria-expanded="false">${ICON_LANGUAGE}<span class="rfh__locale-label">${escapeHtml(current.label)}</span></button><ul class="rfh__locale-menu" role="menu">${items}</ul></div>`;
}

function renderPatreon(item, data, options) {
  if (!item) {
    return '';
  }
  const label = uiText(data, 'becomePatron', options.locale, 'Become a Patron');
  return `<a class="rfh__patreon" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}"><img src="${PATREON_IMAGE}" alt="${escapeHtml(label)}"></a>`;
}

function renderThemeToggle(options) {
  if (!options.showThemeToggle) {
    return '';
  }
  return `<button type="button" class="rfh__theme" aria-label="Switch between dark and light mode" title="Switch between dark and light mode">${ICON_SUN}${ICON_MOON}</button>`;
}

function renderDrawer(data, options) {
  if (!options.standalone) {
    return '';
  }
  const brand = data.brand || {};
  const brandHref = resolveBrandHref(brand.href, options);
  const left = Array.isArray(data.left) ? data.left : [];
  const right = (Array.isArray(data.right) ? data.right : []).filter(
    (item) => item.type !== 'localeDropdown' && item.presentation !== 'patreon',
  );
  const patreon = (data.right || []).find(
    (item) => item.presentation === 'patreon',
  );
  const locales = localesFor(data, options);
  const currentLocale = localeFor(options.locale, data, options);
  const links = [...left, ...right]
    .map(
      (item) =>
        `<li${item.feature ? ` data-rfh-feature="${escapeHtml(item.feature)}"` : ''}>${renderAnchor(item, options, 'rfh__drawer-link')}</li>`,
    )
    .join('');
  const localeLinks = locales
    .map((locale) => {
      const active =
        normalizeLocaleCode(locale.code) ===
        normalizeLocaleCode(currentLocale.code);
      const href = localizedLocaleHref(locale, options);
      return `<li><a class="rfh__drawer-link${active ? ' rfh__drawer-link--active' : ''}" data-rfh-locale="${escapeHtml(locale.code)}" data-rfh-locale-href="${escapeHtml(locale.href || '/')}" href="${escapeHtml(href)}" lang="${escapeHtml(locale.code)}">${escapeHtml(locale.label)}</a></li>`;
    })
    .join('');
  const languagesLabel = uiText(data, 'languages', options.locale, 'Languages');
  const patronLabel = uiText(data, 'becomePatron', options.locale, 'Become a Patron');
  const patreonLink = patreon
    ? `<li><a class="rfh__drawer-link" data-rfh-ui="becomePatron" href="${escapeHtml(patreon.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(patronLabel)}</a></li>`
    : '';
  return `<div class="rfh__backdrop" data-rfh-close="true"></div><aside class="rfh__drawer" aria-label="Mobile navigation"><div class="rfh__drawer-header"><a class="rfh__brand" href="${escapeHtml(brandHref)}" data-rfh-brand="true">${brand.logo ? `<img class="rfh__logo" src="${escapeHtml(brand.logo)}" alt="Rayforge Logo" width="48" height="48">` : ''}<span class="rfh__title">${escapeHtml(brand.title || '')}</span></a>${renderThemeToggle(options)}</div><ul class="rfh__drawer-list">${links}<li class="rfh__drawer-section" data-rfh-ui="languages">${escapeHtml(languagesLabel)}</li>${localeLinks}${patreonLink}</ul></aside>`;
}

export function renderHeader(data, rawOptions = {}) {
  const options = normalizeOptions(rawOptions);
  const brand = data.brand || {};
  const brandHref = resolveBrandHref(brand.href, options);
  const left = Array.isArray(data.left) ? data.left : [];
  const right = Array.isArray(data.right) ? data.right : [];
  const patreon = right.find((item) => item.presentation === 'patreon');
  const rightItems = right.filter((item) => item.presentation !== 'patreon');
  const leftHtml = left.map((item) => renderAnchor(item, options, 'rfh__link')).join('');
  const rightHtml = rightItems
    .map((item) =>
      item.type === 'localeDropdown'
        ? renderLocale(data, options)
        : renderAnchor(item, options, 'rfh__link'),
    )
    .join('');
  const brandLogo = brand.logo
    ? `<img class="rfh__logo" src="${escapeHtml(brand.logo)}" alt="Rayforge Logo" width="48" height="48">`
    : '';
  return `<header class="rfh navbar" role="banner"><div class="rfh__inner"><div class="rfh__left"><button type="button" class="rfh__menu-button" aria-label="Toggle navigation bar" aria-expanded="${options.mobileMenuOpen ? 'true' : 'false'}">${ICON_MENU}</button><a class="rfh__brand" href="${escapeHtml(brandHref)}" data-rfh-brand="true">${brandLogo}<span class="rfh__title">${escapeHtml(brand.title || '')}</span></a><nav class="rfh__links rfh__links--left" aria-label="Main">${leftHtml}</nav></div><div class="rfh__right"><nav class="rfh__links rfh__links--right" aria-label="Secondary">${rightHtml}</nav>${renderPatreon(patreon, data, options)}${renderThemeToggle(options)}</div></div></header>${renderDrawer(data, options)}`;
}

function addListener(element, type, handler) {
  element.addEventListener(type, handler);
  return () => element.removeEventListener(type, handler);
}

function findHeader(root) {
  if (!root) {
    return null;
  }
  if (root.matches && root.matches('.rfh')) {
    return root;
  }
  return root.querySelector ? root.querySelector('.rfh') : null;
}

function closeStandaloneMenu(header, menuButton) {
  header.classList.remove('is-open');
  if (menuButton) {
    menuButton.setAttribute('aria-expanded', 'false');
  }
  document.body.classList.remove('rfh-drawer-open');
}

function closeLocales(header) {
  header.querySelectorAll('.rfh__locale.is-open').forEach((wrap) => {
    wrap.classList.remove('is-open');
    const button = wrap.querySelector('.rfh__locale-toggle');
    if (button) {
      button.setAttribute('aria-expanded', 'false');
    }
  });
}

export function hydrateHeader(root, data, rawOptions = {}) {
  const header = findHeader(root);
  if (!header) {
    return () => {};
  }
  const options = normalizeOptions(rawOptions);
  const disposers = [];
  const scope =
    root && root.querySelector && root !== header
      ? root
      : header.parentElement || header;

  rememberLocale(options.locale, data);
  scope.querySelectorAll('[data-rfh-locale]').forEach((link) => {
    disposers.push(
      addListener(link, 'click', () =>
        rememberLocale(link.getAttribute('data-rfh-locale'), data),
      ),
    );
  });

  const menuButton = header.querySelector('.rfh__menu-button');
  if (menuButton) {
    disposers.push(
      addListener(menuButton, 'click', (event) => {
        event.preventDefault();
        if (options.standalone) {
          const open = !document.body.classList.contains('rfh-drawer-open');
          header.classList.toggle('is-open', open);
          document.body.classList.toggle('rfh-drawer-open', open);
          menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
        } else if (options.onToggleMobileMenu) {
          options.onToggleMobileMenu();
        }
      }),
    );
  }

  if (options.standalone) {
    scope.querySelectorAll('[data-rfh-close]').forEach((element) => {
      disposers.push(
        addListener(element, 'click', () =>
          closeStandaloneMenu(header, menuButton),
        ),
      );
    });
    scope.querySelectorAll('.rfh__drawer a').forEach((element) => {
      disposers.push(
        addListener(element, 'click', () =>
          closeStandaloneMenu(header, menuButton),
        ),
      );
    });
  }

  header.querySelectorAll('.rfh__locale-toggle').forEach((button) => {
    disposers.push(
      addListener(button, 'click', (event) => {
        event.preventDefault();
        const wrap = button.closest('.rfh__locale');
        if (!wrap) {
          return;
        }
        const open = !wrap.classList.contains('is-open');
        closeLocales(header);
        if (open) {
          wrap.classList.add('is-open');
          button.setAttribute('aria-expanded', 'true');
        }
      }),
    );
  });

  scope.querySelectorAll('.rfh__theme').forEach((themeButton) => {
    disposers.push(
      addListener(themeButton, 'click', () => {
        if (options.onToggleTheme) {
          options.onToggleTheme();
        } else {
          const next =
            document.documentElement.getAttribute('data-theme') === 'dark'
              ? 'light'
              : 'dark';
          document.documentElement.setAttribute('data-theme', next);
          try {
            localStorage.setItem('theme', next);
          } catch {
            /* ignore storage errors */
          }
        }
        updateHeader(header, data, options);
      }),
    );
  });

  disposers.push(
    addListener(header, 'click', (event) => {
      const clickedLocale =
        event.target && event.target.closest
          ? event.target.closest('.rfh__locale')
          : null;
      if (clickedLocale) {
        return;
      }
      const anchor =
        event.target && event.target.closest
          ? event.target.closest('a')
          : null;
      closeLocales(header);
      if (!anchor) {
        return;
      }
      if (options.standalone) {
        return;
      }
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) {
        return;
      }
      if (
        anchor.closest('.rfh__locale') ||
        anchor.closest('.rfh__drawer') ||
        anchor.hasAttribute('data-rfh-shop')
      ) {
        return;
      }
      const href = anchor.getAttribute('href') || '';
      if (
        !href.startsWith('/') ||
        href.startsWith('//') ||
        !options.navigate
      ) {
        return;
      }
      event.preventDefault();
      options.navigate(href);
    }),
  );

  disposers.push(
    addListener(document, 'click', (event) => {
      if (!header.querySelector('.rfh__locale.is-open')) {
        return;
      }
      if (event.target && event.target.closest && event.target.closest('.rfh__locale')) {
        return;
      }
      closeLocales(header);
    }),
  );

  disposers.push(
    addListener(document, 'keydown', (event) => {
      if (event.key !== 'Escape') {
        return;
      }
      closeLocales(header);
      if (document.body.classList.contains('rfh-drawer-open')) {
        closeStandaloneMenu(header, menuButton);
      }
    }),
  );

  updateHeader(header, data, options);

  return () => {
    disposers.forEach((dispose) => dispose());
  };
}

export function updateHeader(root, data, rawOptions = {}) {
  const header = findHeader(root);
  if (!header) {
    return;
  }
  const scope =
    root && root.querySelector && root !== header
      ? root
      : header.parentElement || header;
  const options = normalizeOptions(rawOptions);
  const currentLocale = localeFor(options.locale, data, options);
  const navItems = [
    ...(Array.isArray(data.left) ? data.left : []),
    ...(Array.isArray(data.right) ? data.right : []),
  ];

  scope.querySelectorAll('[data-rfh-brand]').forEach((brand) => {
    const brandData = data.brand || {};
    brand.setAttribute('href', resolveBrandHref(brandData.href, options));
  });

  scope.querySelectorAll('[data-rfh-href]').forEach((element) => {
    const rawHref = element.getAttribute('data-rfh-href') || '';
    const external = element.hasAttribute('target');
    const shop = element.hasAttribute('data-rfh-shop');
    const item = { href: rawHref, external, shop };
    const href = resolveItemHref(item, options);
    element.setAttribute('href', href);

    const isLink = element.classList.contains('rfh__link');
    const isDrawerLink = element.classList.contains('rfh__drawer-link');
    if (!isLink && !isDrawerLink) {
      return;
    }
    const itemData = navItems.find(
      (navItem) =>
        String(navItem.href || '') === rawHref &&
        Boolean(navItem.shop) === shop,
    );
    if (itemData) {
      const labelElement = element.querySelector('.rfh__label');
      if (labelElement) {
        labelElement.textContent = localizedItemLabel(
          itemData,
          options.locale,
        );
      }
    }
    const baseClass = isDrawerLink ? 'rfh__drawer-link' : 'rfh__link';
    const active = itemIsActive(item, options);
    const classes = [baseClass];
    if (active) {
      classes.push(`${baseClass}--active`);
    }
    if (rawHref && element.getAttribute('class')?.includes('rfh__link--discussions')) {
      classes.push('rfh__link--discussions');
    }
    element.setAttribute('class', classes.join(' '));
    if (active) {
      element.setAttribute('aria-current', 'page');
    } else {
      element.removeAttribute('aria-current');
    }
  });

  scope.querySelectorAll('[data-rfh-locale]').forEach((element) => {
    const code = element.getAttribute('data-rfh-locale');
    const locale = localeFor(code, data, options);
    const href = localizedLocaleHref(locale, options);
    element.setAttribute('href', href);
    const active =
      normalizeLocaleCode(code) === normalizeLocaleCode(currentLocale.code);
    const isLocaleLink = element.classList.contains('rfh__locale-link');
    const isDrawerLink = element.classList.contains('rfh__drawer-link');
    if (isLocaleLink || isDrawerLink) {
      const baseClass = isLocaleLink ? 'rfh__locale-link' : 'rfh__drawer-link';
      element.setAttribute(
        'class',
        `${baseClass}${active ? ` ${baseClass}--active` : ''}`,
      );
    }
  });

  scope.querySelectorAll('.rfh__locale-label').forEach((label) => {
    label.textContent = currentLocale.label;
  });

  scope.querySelectorAll('[data-rfh-ui]').forEach((element) => {
    const key = element.getAttribute('data-rfh-ui');
    if (!key) {
      return;
    }
    element.textContent = uiText(
      data,
      key,
      options.locale,
      element.textContent,
    );
  });

  scope.querySelectorAll('.rfh__theme').forEach((themeButton) => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeButton.setAttribute(
      'aria-label',
      `Switch between dark and light mode (currently ${dark ? 'dark' : 'light'} mode)`,
    );
    themeButton.setAttribute('title', dark ? 'dark mode' : 'light mode');
  });

  const menuButton = header.querySelector('.rfh__menu-button');
  if (menuButton && !options.standalone) {
    menuButton.setAttribute(
      'aria-expanded',
      options.mobileMenuOpen ? 'true' : 'false',
    );
  }
}

function ensureStylesheet() {
  if (
    document.querySelector('link[rel="stylesheet"][href="/site-header.css"]')
  ) {
    return;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = '/site-header.css';
  document.head.appendChild(link);
}

function featureAttributeName(name) {
  return (
    'data-rayforge-feature-' +
    name.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`)
  );
}

function applyFeatureFlags(flags) {
  if (typeof document === 'undefined' || !document.documentElement) {
    return;
  }
  const values =
    flags ||
    (typeof window !== 'undefined' ? window.RAYFORGE_FEATURE_FLAGS : null) ||
    {};
  ['shopMenu'].forEach((name) => {
    document.documentElement.setAttribute(
      featureAttributeName(name),
      values[name] === false ? 'false' : 'true',
    );
  });
}

function loadFeatureFlags() {
  if (typeof window === 'undefined') {
    return Promise.resolve({});
  }
  if (window.RAYFORGE_FEATURE_FLAGS) {
    return Promise.resolve(window.RAYFORGE_FEATURE_FLAGS);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector('script[data-rfh-feature-flags]');
    if (existing) {
      existing.addEventListener(
        'load',
        () => resolve(window.RAYFORGE_FEATURE_FLAGS || {}),
        { once: true },
      );
      existing.addEventListener('error', () => resolve({}), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = `/feature-flags/flags.js?t=${Math.floor(Date.now() / 300000)}`;
    script.async = true;
    script.dataset.rfhFeatureFlags = 'true';
    script.addEventListener(
      'load',
      () => resolve(window.RAYFORGE_FEATURE_FLAGS || {}),
      { once: true },
    );
    script.addEventListener('error', () => resolve({}), { once: true });
    document.head.appendChild(script);
  });
}

async function mountStandaloneHeader() {
  if (typeof document === 'undefined') {
    return;
  }
  const mount = document.querySelector('[data-rfh-mount]');
  if (!mount || mount.getAttribute('data-rfh-mounted') === 'true') {
    return;
  }
  const dataUrl = mount.getAttribute('data-rfh-mount') || '/site-nav.json';
  ensureStylesheet();
  const flagsPromise = loadFeatureFlags();
  try {
    const response = await fetch(dataUrl, { credentials: 'same-origin' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    applyFeatureFlags(await flagsPromise);
    if (!document.documentElement.getAttribute('data-theme')) {
      try {
        const storedTheme = window.localStorage.getItem('theme');
        document.documentElement.setAttribute(
          'data-theme',
          storedTheme === 'dark' ? 'dark' : 'light',
        );
      } catch {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    }
    const requestedLocale = mount.getAttribute('data-rfh-locale') || 'en';
    const availableLocales = (mount.getAttribute('data-rfh-locales') || '')
      .split(',')
      .map((code) => code.trim())
      .filter(Boolean);
    const siteLocale =
      findLocaleEntry(requestedLocale, data) || (data.locales || [])[0];
    const options = {
      host: 'shop',
      standalone: true,
      pathname: window.location.pathname,
      search: window.location.search,
      hash: window.location.hash,
      locale: siteLocale?.code || requestedLocale,
      localeBaseUrl: siteLocale?.href || '/',
      availableLocales,
      defaultLocale: data.locales?.[0]?.code || 'en',
      showThemeToggle: true,
    };
    mount.innerHTML = renderHeader(data, options);
    mount.setAttribute('data-rfh-mounted', 'true');
    hydrateHeader(mount, data, options);
    document.body.classList.add('rfh-on');
  } catch (error) {
    console.error('[rayforge-site-header] failed to mount shared header', error);
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountStandaloneHeader);
  } else {
    mountStandaloneHeader();
  }
}
