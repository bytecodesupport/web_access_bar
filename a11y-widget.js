/**
 * A11y Widget — framework-agnostic accessibility toolbar
 * Works on any site: plain HTML, React, Vue, Angular, etc.
 *
 * Usage (one script tag — CSS loads automatically):
 *   <script src="a11y-widget.js" defer data-auto-init="true" data-lang="en"></script>
 *
 * Or manual init:
 *   <script>A11yWidget.init({ lang: 'he', position: 'right', theme: { primary: '#0d9488' } });</script>
 */
(function (global) {
    'use strict';

    var STORAGE_KEY = 'a11y-widget-state';
    var WIDGET_ID = 'a11y-widget';

    var ICONS = {
        trigger: '<svg id="a11y-widget-trigger-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108.5 86.7" aria-hidden="true"><circle cx="43.3" cy="43.5" r="43.3" class="a11y-trigger-circle"></circle><path class="a11y-trigger-icon" d="M32.5 46.1c-1.2-1.3-2.5-2.5-3.7-3.8 0 0 0.1-0.1 0.1-0.1 2.1-1.9 4.5-3.2 7.3-3.7 0.2 0 0.4-0.1 0.6-0.3 2.3-2.6 4.6-5.2 6.8-7.8 0 0 0.1-0.1 0.1-0.2 -0.7-0.4-1.3-0.8-2-1.2 -0.5-0.3-1.1-0.6-1.6-0.9 -0.3-0.2-0.5-0.1-0.8 0.1 -1.4 1.3-2.8 2.6-4.3 3.8 -0.5 0.4-1.1 0.8-1.8 1 -1.1 0.3-2.2-0.2-2.9-1.2 -0.7-1-0.8-2.3-0.1-3.2 0.6-0.7 1.3-1.4 2-2 1.6-1.5 3.3-2.9 4.9-4.4 1.2-1.1 2.4-1.2 3.9-0.4 4.3 2.5 8.6 4.9 12.9 7.4 1.7 1 2.3 3.2 1.2 4.8 -0.7 1-1.5 1.9-2.3 2.8 -1.1 1.3-2.2 2.5-3.4 3.8 0.7 0 1.4 0 2.1 0 2.6-0.1 5.2-0.3 7.8-0.4 2-0.1 3.3 1.3 3.2 3.3 -0.1 2.2-0.4 4.5-0.5 6.7 -0.2 2.5-0.4 4.9-0.6 7.4 0 0.4-0.1 0.9-0.2 1.3 -0.3 1.4-1.7 2.4-3.2 2.2 -1.5-0.2-2.7-1.5-2.6-3 0.1-1.5 0.2-3.1 0.3-4.6 0.2-2.4 0.4-4.8 0.6-7.3 -1.3 0.1-2.5 0.1-3.8 0.2 1.3 2.8 1.7 5.8 1.3 8.8 -0.4 3-1.7 5.7-4 8 -1.2-1.3-2.4-2.6-3.7-3.9 1.9-2.1 2.7-4.8 2.3-7.7 -0.3-2.3-1.4-4.2-3.1-5.7C42.8 43.6 37.4 42 32.5 46.1z"></path><path class="a11y-trigger-icon" d="M27.3 43.8c1.2 1.3 2.4 2.5 3.5 3.7 0.2 0.2 0.1 0.4 0 0.6 -1.9 3.2-2 6.5-0.1 9.8 2.8 4.7 8.5 6.1 13.2 3.3 0.3-0.2 0.5-0.2 0.7 0.1 1.1 1.1 2.2 2.1 3.3 3.2 0.1 0.1 0.2 0.2 0.2 0.3 -4.9 4-13.4 4.6-19.3-0.6C23 58.9 22.5 49.8 27.3 43.8z"></path><path class="a11y-trigger-icon" d="M56.2 28.7c-2.7 0-4.9-2.2-4.9-4.9 0-2.6 2.3-4.9 5-4.9 2.7 0 4.8 2.2 4.8 4.9C61.1 26.6 59 28.7 56.2 28.7z"></path><circle cx="90.9" cy="17.6" r="17.6" class="a11y-trigger-badge"></circle><path class="a11y-trigger-badge-shadow" d="M86.4 25.6l9.1 9.1c7.5-2 13.1-8.8 13.1-17 0-0.2 0-0.3 0-0.5l-7.1-6.6L86.4 25.6z"></path><path class="a11y-trigger-check" d="M91.3 21.6c0.8 0.8 0.8 2.1 0 2.9l-1.6 1.6c-0.8 0.8-2.1 0.8-2.9 0L79.8 19c-0.8-0.8-0.8-2.1 0-2.9l1.6-1.6c0.8-0.8 2.1-0.8 2.9 0L91.3 21.6z"></path><path class="a11y-trigger-check" d="M97.5 9.3c0.8-0.8 2.1-0.8 2.9 0l1.6 1.6c0.8 0.8 0.8 2.1 0 2.9L89.8 26c-0.8 0.8-2.1 0.8-2.9 0l-1.6-1.6c-0.8-0.8-0.8-2.1 0-2.9L97.5 9.3z"></path></svg>',
        close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.3 5.71 12 12l6.3 6.29-1.42 1.42L10.59 13.4 4.29 19.71 2.88 18.3 9.17 12 2.88 5.71 4.29 4.29 10.59 10.6l6.29-6.3z"/></svg>',
        keyboard: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 5H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 2H5v-2h2v2zm0-3H5V8h2v2zm9 7H8v-2h8v2zm0-4h-2v-2h2v2zm0-3h-2V8h2v2zm3 3h-2v-2h2v2zm0-3h-2V8h2v2z"/></svg>',
        animation: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
        contrast: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.04 10 9c0 4.41-3.58 8-8 8h-1.5c-.83 0-1.5.67-1.5 1.5S11.17 22 12 22zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8V4z"/></svg>',
        link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>',
        title: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4v3h5.5v12h3V7H19V4H5z"/></svg>',
        font: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.93 13.5h4.14L12 7.98 9.93 13.5zM20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-4.05 16.5l-1.14-3H9.19l-1.12 3H5.96L11 4h2l5.05 14.5h-2.05z"/></svg>',
        zoomIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zM12 10h-2v2H9v-2H7V9h2V7h1v2h2v1z"/></svg>',
        zoomOut: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14zM7 9h5v1H7V9z"/></svg>',
        cursor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.64 21.97a.99.99 0 0 1-1.33-.47l-2.18-4.74l-2.51 2.02c-.17.14-.38.22-.62.22a1 1 0 0 1-1-1V3a1 1 0 0 1 1.5-.86l7.97 4.58a1 1 0 0 1 0 1.72l-4.46 2.56l2.18 4.74a1 1 0 0 1-.47 1.33z"/></svg>',
        image: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>',
        hideImages: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/><path d="M3 3l18 18" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
        readingMask: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v3H3V5zm0 11h18v3H3v-3z"/><rect x="3" y="10" width="18" height="4" fill="currentColor" opacity="0.35"/></svg>',
        plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>',
        minus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 13H5v-2h14v2z"/></svg>',
        document: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-1 2.5L18.5 9H13V4.5zM8 18v-2h8v2H8zm0-4v-2h8v2H8z"/></svg>',
        spacing: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>',
        report: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm1 7h-2v2h2V9zm0 4h-2v6h2v-6z"/></svg>',
        chevronDown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>',
        accessibility: '<svg viewBox="0 0 108.5 86.7" aria-hidden="true"><circle cx="43.3" cy="43.5" r="43.3" fill="currentColor" opacity="0.18"></circle><path fill="currentColor" d="M32.5 46.1c-1.2-1.3-2.5-2.5-3.7-3.8 0 0 0.1-0.1 0.1-0.1 2.1-1.9 4.5-3.2 7.3-3.7 0.2 0 0.4-0.1 0.6-0.3 2.3-2.6 4.6-5.2 6.8-7.8 0 0 0.1-0.1 0.1-0.2 -0.7-0.4-1.3-0.8-2-1.2 -0.5-0.3-1.1-0.6-1.6-0.9 -0.3-0.2-0.5-0.1-0.8 0.1 -1.4 1.3-2.8 2.6-4.3 3.8 -0.5 0.4-1.1 0.8-1.8 1 -1.1 0.3-2.2-0.2-2.9-1.2 -0.7-1-0.8-2.3-0.1-3.2 0.6-0.7 1.3-1.4 2-2 1.6-1.5 3.3-2.9 4.9-4.4 1.2-1.1 2.4-1.2 3.9-0.4 4.3 2.5 8.6 4.9 12.9 7.4 1.7 1 2.3 3.2 1.2 4.8 -0.7 1-1.5 1.9-2.3 2.8 -1.1 1.3-2.2 2.5-3.4 3.8 0.7 0 1.4 0 2.1 0 2.6-0.1 5.2-0.3 7.8-0.4 2-0.1 3.3 1.3 3.2 3.3 -0.1 2.2-0.4 4.5-0.5 6.7 -0.2 2.5-0.4 4.9-0.6 7.4 0 0.4-0.1 0.9-0.2 1.3 -0.3 1.4-1.7 2.4-3.2 2.2 -1.5-0.2-2.7-1.5-2.6-3 0.1-1.5 0.2-3.1 0.3-4.6 0.2-2.4 0.4-4.8 0.6-7.3 -1.3 0.1-2.5 0.1-3.8 0.2 1.3 2.8 1.7 5.8 1.3 8.8 -0.4 3-1.7 5.7-4 8 -1.2-1.3-2.4-2.6-3.7-3.9 1.9-2.1 2.7-4.8 2.3-7.7 -0.3-2.3-1.4-4.2-3.1-5.7C42.8 43.6 37.4 42 32.5 46.1z"></path><path fill="currentColor" d="M27.3 43.8c1.2 1.3 2.4 2.5 3.5 3.7 0.2 0.2 0.1 0.4 0 0.6 -1.9 3.2-2 6.5-0.1 9.8 2.8 4.7 8.5 6.1 13.2 3.3 0.3-0.2 0.5-0.2 0.7 0.1 1.1 1.1 2.2 2.1 3.3 3.2 0.1 0.1 0.2 0.2 0.2 0.3 -4.9 4-13.4 4.6-19.3-0.6C23 58.9 22.5 49.8 27.3 43.8z"></path><path fill="currentColor" d="M56.2 28.7c-2.7 0-4.9-2.2-4.9-4.9 0-2.6 2.3-4.9 5-4.9 2.7 0 4.8 2.2 4.8 4.9C61.1 26.6 59 28.7 56.2 28.7z"></path><circle cx="90.9" cy="17.6" r="17.6" fill="currentColor"></circle><path fill="#fff" d="M91.3 21.6c0.8 0.8 0.8 2.1 0 2.9l-1.6 1.6c-0.8 0.8-2.1 0.8-2.9 0L79.8 19c-0.8-0.8-0.8-2.1 0-2.9l1.6-1.6c0.8-0.8 2.1-0.8 2.9 0L91.3 21.6z"></path><path fill="#fff" d="M97.5 9.3c0.8-0.8 2.1-0.8 2.9 0l1.6 1.6c0.8 0.8 0.8 2.1 0 2.9L89.8 26c-0.8 0.8-2.1 0.8-2.9 0l-1.6-1.6c-0.8-0.8-0.8-2.1 0-2.9L97.5 9.3z"></path></svg>',
        profileMotor: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2.5"/><path d="M7 10h10v2h-2v8h-2v-8h-2v8H9v-8H7v-2z"/><circle cx="7" cy="19" r="2.5"/><circle cx="17" cy="19" r="2.5"/></svg>',
        profileColorBlind: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.55 0 1-.45 1-1 0-.24-.09-.46-.24-.64-.15-.18-.24-.4-.24-.64 0-.55.45-1 1-1h1.74c2.76 0 5-2.24 5-5 0-4.42-3.58-8-8-8z"/></svg>',
        profileDyslexia: '<svg viewBox="0 0 24 24" aria-hidden="true"><text x="4" y="17" font-size="14" font-weight="700" fill="currentColor">Df</text></svg>',
        profileLowVision: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>',
        profileCognitive: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 2v5.5H6.5L2 13l4.5 5.5H11V24h2v-5.5h4.5L22 13l-4.5-5.5H13V2h-2z"/></svg>',
        profileSeizure: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7zm-1 14v2h2v-2h-2z"/><path d="M8 8l1.5 1.5M16 8l-1.5 1.5M10 11h4" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>',
        profileAdhd: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    };

    var DEFAULT_STATEMENT = {
        coordinatorName: '',
        coordinatorEmail: '',
        lastUpdated: '2026-07-02',
        content: null,
    };

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    var LANG_OPTIONS = [
        { code: 'en', short: 'EN' },
        { code: 'he', short: 'HE' },
        { code: 'ru', short: 'RU' },
        { code: 'es', short: 'ES' },
        { code: 'fr', short: 'FR' },
        { code: 'de', short: 'DE' },
    ];

    var COORDINATOR_DEFAULTS = {
        he: 'רכז/ת הנגישות',
        ru: 'Координатор по доступности',
        es: 'Coordinador de accesibilidad',
        fr: 'Coordinateur accessibilité',
        de: 'Barrierefreiheits-Koordinator',
    };

    var EMAIL_LABELS = {
        he: 'דוא"ל: ',
        ru: 'Email: ',
        es: 'Correo: ',
        fr: 'E-mail : ',
        de: 'E-Mail: ',
    };

    function buildStatementHtml(lang, cfg) {
        if (cfg.content && cfg.content[lang]) {
            return cfg.content[lang];
        }

        var name = escapeHtml(cfg.coordinatorName || COORDINATOR_DEFAULTS[lang] || 'Accessibility Coordinator');
        var email = cfg.coordinatorEmail ? escapeHtml(cfg.coordinatorEmail) : '';
        var updated = escapeHtml(cfg.lastUpdated || '');
        var emailPrefix = EMAIL_LABELS[lang] || 'Email: ';
        var emailLine = email
            ? '<p><strong>' + emailPrefix + '</strong><a href="mailto:' + email + '">' + email + '</a></p>'
            : '';

        if (lang === 'he') {
            return ''
                + '<h3>מבוא</h3>'
                + '<p>מרחב האינטרנט מהווה פלטפורמה לביטוי ולהצגה עצמית, ומשמש אותנו כזירה חברתית, מסחרית ומקצועית. ככזה, קיים חובה לאפשר לציבור חוויית גלישה נוחה וקלה ככל האפשר.</p>'
                + '<p>השקענו משאבים רבים כדי להנגיש אתר זה, על מנת לאפשר חוויית גלישה לכלל האוכלוסייה ולאנשים עם מוגבלויות בפרט. העיקרון המוביל אותנו הוא כבוד האדם וחירותו — אבן יסוד בחברה הישראלית, לפיה לכל אחד ואחת זכויות שוות.</p>'
                + '<h3>שימוש ברכיב ההנגשה</h3>'
                + '<p>אתר זה משלב רכיב הנגשה המסייע בהנגשת האתר לאנשים עם מוגבלות.</p>'
                + '<h3>תפריט כלי הנגישות</h3>'
                + '<ul>'
                + '<li>פרופילי נגישות — הפעלה מהירה של קבוצות כלים</li>'
                + '<li>ניווט מקלדת בין קישורי האתר</li>'
                + '<li>ביטול הבהובים ואנימציות</li>'
                + '<li>מצב מונוכром (שחור-לבן)</li>'
                + '<li>מצב ספיה (גוון חום)</li>'
                + '<li>ניגודיות גבוהה</li>'
                + '<li>מצב שחור-צהוב</li>'
                + '<li>היפוך צבעים</li>'
                + '<li>הדגשת כותרות</li>'
                + '<li>הדגשת קישורים</li>'
                + '<li>הצגת תיאור חלופי לתמונות במעבר עכבר</li>'
                + '<li>הצגת תיאורים חלופיים לתמונות באופן קבוע</li>'
                + '<li>הסתרת תמונות</li>'
                + '<li>מסכת קריאה</li>'
                + '<li>גופן קריא</li>'
                + '<li>הגדלת והקטנת מרווח שורות</li>'
                + '<li>הגדלת והקטנת מרווח אותיות</li>'
                + '<li>קו תחתון לקישורים</li>'
                + '<li>דיווח על הפרת נגישות</li>'
                + '<li>הגדלת והקטנת גודל הגופן</li>'
                + '<li>הגדלת והקטנת תצוגת המסך</li>'
                + '<li>סמן עכבר גדול (לבן / שחור)</li>'
                + '<li>הצגת הצהרת נגישות</li>'
                + '<li>איפוס הגדרות הנגישות</li>'
                + '</ul>'
                + '<h3>קיצורי מקלדת</h3>'
                + '<ul>'
                + '<li><kbd>Esc</kbd> — פתיחה וסגירה של סרגל הנגישות</li>'
                + '<li><kbd>Ctrl</kbd> + <kbd>+</kbd> — הגדלת טקסט</li>'
                + '<li><kbd>Ctrl</kbd> + <kbd>-</kbd> — הקטנת טקסט</li>'
                + '<li><kbd>Ctrl</kbd> + <kbd>0</kbd> — איפוס גודל הטקסט</li>'
                + '<li><kbd>Space</kbd> — גלילה מטה</li>'
                + '<li><kbd>F11</kbd> — מסך מלא</li>'
                + '</ul>'
                + '<h3>למען הסר ספק</h3>'
                + '<p>אנו מחויבים להנגיש את האתר לכלל האנשים, עם ובלי מוגבלויות. ייתכן שיתקלו אלמנטים שאינם נגישים במלואם; אנו פועלים לשפר ולהנגיש ברמה גבוהה ככל האפשר. אם נתקלתם בקושי בגלישה, נשמח שתפנו אלינו.</p>'
                + '<h3>פרטי רכז/ת הנגישות בארגון</h3>'
                + '<p><strong>' + name + '</strong></p>'
                + emailLine
                + '<p><strong>הצהרה עודכנה לאחרונה:</strong> ' + updated + '</p>';
        }

        return ''
            + '<h3>Introduction</h3>'
            + '<p>The internet serves as a platform for expression and self-representation — a social, commercial, and professional arena. We are committed to providing the public with the most comfortable browsing experience possible.</p>'
            + '<p>We have invested considerable resources to make this site accessible, enabling an enjoyable browsing experience for the entire population, and for people with disabilities in particular. Our guiding principle is human dignity and freedom — the cornerstone of Israeli society, where all people have equal rights.</p>'
            + '<h3>Using the accessibility component</h3>'
            + '<p>This website incorporates an accessibility toolbar that helps make the site accessible to people with disabilities.</p>'
            + '<h3>Accessibility toolbar menu</h3>'
            + '<ul>'
            + '<li>Accessibility profiles — quick presets for common needs</li>'
            + '<li>Keyboard navigation between site links</li>'
            + '<li>Stop flashes and moving elements</li>'
            + '<li>Monochrome (black and white) mode</li>'
            + '<li>Sepia (brown tint) mode</li>'
            + '<li>High contrast mode</li>'
            + '<li>Black and yellow mode</li>'
            + '<li>Invert colors</li>'
            + '<li>Highlight headings</li>'
            + '<li>Highlight links</li>'
            + '<li>Show image alt text on hover</li>'
            + '<li>Show image alt text permanently</li>'
            + '<li>Hide images</li>'
            + '<li>Reading mask</li>'
            + '<li>Readable font</li>'
            + '<li>Increase and decrease line height</li>'
            + '<li>Increase and decrease letter spacing</li>'
            + '<li>Underline links</li>'
            + '<li>Report accessibility violation</li>'
            + '<li>Increase and decrease font size</li>'
            + '<li>Zoom in and zoom out</li>'
            + '<li>Large cursor (white / black)</li>'
            + '<li>View accessibility statement</li>'
            + '<li>Reset accessibility settings</li>'
            + '</ul>'
            + '<h3>Keyboard shortcuts</h3>'
            + '<ul>'
            + '<li><kbd>Esc</kbd> — open and close the accessibility toolbar</li>'
            + '<li><kbd>Ctrl</kbd> + <kbd>+</kbd> — increase text size</li>'
            + '<li><kbd>Ctrl</kbd> + <kbd>-</kbd> — decrease text size</li>'
            + '<li><kbd>Ctrl</kbd> + <kbd>0</kbd> — reset text size</li>'
            + '<li><kbd>Space</kbd> — scroll down</li>'
            + '<li><kbd>F11</kbd> — full screen</li>'
            + '</ul>'
            + '<h3>For the avoidance of doubt</h3>'
            + '<p>We are committed to making our site accessible to all people, with and without disabilities. You may encounter elements that are not fully accessible; we continue working to improve accessibility at the highest level. If you experience any difficulty browsing the site, please contact us.</p>'
            + '<h3>Accessibility coordinator</h3>'
            + '<p><strong>' + name + '</strong></p>'
            + emailLine
            + '<p><strong>Statement last updated:</strong> ' + updated + '</p>';
    }

    var I18N = {
        he: {
            title: 'סרגל נגישות',
            openToolbar: 'פתיחת סרגל נגישות',
            closeToolbar: 'סגירת סרגל נגישות',
            reset: 'איפוס הגדרות',
            keyboardNav: 'ניווט מקלדת',
            stopAnimations: 'ביטול הבהובים',
            monochrome: 'מונוכרום',
            sepia: 'ספיה',
            highContrast: 'ניגודיות גבוהה',
            blackYellow: 'שחור צהוב',
            invert: 'היפוך צבעים',
            highlightTitles: 'הדגשת כותרות',
            highlightLinks: 'הדגשת קישורים',
            tooltipHover: 'הצגת תיאור',
            tooltipVisible: 'תיאור קבוע',
            hideImages: 'הסתרת תמונות',
            readingMask: 'מסכת קריאה',
            readableFonts: 'גופן קריא',
            underlineLinks: 'קו תחתון לקישורים',
            increaseLineHeight: 'הגדלת מרווח שורות',
            decreaseLineHeight: 'הקטנת מרווח שורות',
            increaseLetterSpacing: 'הגדלת מרווח אותיות',
            decreaseLetterSpacing: 'הקטנת מרווח אותיות',
            increaseFont: 'הגדלת גופן',
            decreaseFont: 'הקטנת גופן',
            zoomIn: 'הגדלת מסך',
            zoomOut: 'הקטנת מסך',
            whiteCursor: 'סמן גדול לבן',
            blackCursor: 'סמן גדול שחור',
            switchLang: 'בחירת שפה',
            langHe: 'עברית',
            langEn: 'אנגלית',
            langRu: 'רוסית',
            langEs: 'ספרדית',
            langFr: 'צרפתית',
            langDe: 'גרמנית',
            viewStatement: 'הצהרת נגישות',
            statementTitle: 'הצהרת נגישות',
            closeStatement: 'סגירת הצהרת נגישות',
            close: 'סגור',
            reportViolation: 'דיווח על הפרת נגישות',
            profilesTitle: 'פרופילי נגישות',
            profileMotorImpaired: 'מוגבלות מוטורית',
            profileColorBlind: 'עיוורון צבעים',
            profileDyslexia: 'דיסלקציה',
            profileLowVision: 'ראייה חלשה',
            profileCognitive: 'קוגניטיבי ולמידה',
            profileSeizure: 'התקפים ואפילפסיה',
            profileAdhd: 'ADHD',
        },
        en: {
            title: 'Accessibility Toolbar',
            openToolbar: 'Open accessibility toolbar',
            closeToolbar: 'Close accessibility toolbar',
            reset: 'Reset settings',
            keyboardNav: 'Keyboard navigation',
            stopAnimations: 'Stop animations',
            monochrome: 'Monochrome',
            sepia: 'Sepia',
            highContrast: 'High contrast',
            blackYellow: 'Black & yellow',
            invert: 'Invert colors',
            highlightTitles: 'Highlight titles',
            highlightLinks: 'Highlight links',
            tooltipHover: 'Show alt on hover',
            tooltipVisible: 'Show alt always',
            hideImages: 'Hide images',
            readingMask: 'Reading mask',
            readableFonts: 'Readable fonts',
            underlineLinks: 'Underline links',
            increaseLineHeight: 'Increase line height',
            decreaseLineHeight: 'Decrease line height',
            increaseLetterSpacing: 'Increase letter spacing',
            decreaseLetterSpacing: 'Decrease letter spacing',
            increaseFont: 'Increase font',
            decreaseFont: 'Decrease font',
            zoomIn: 'Zoom in',
            zoomOut: 'Zoom out',
            whiteCursor: 'Large white cursor',
            blackCursor: 'Large black cursor',
            switchLang: 'Switch language',
            langHe: 'Hebrew',
            langEn: 'English',
            langRu: 'Russian',
            langEs: 'Spanish',
            langFr: 'French',
            langDe: 'German',
            viewStatement: 'Accessibility statement',
            statementTitle: 'Accessibility Statement',
            closeStatement: 'Close accessibility statement',
            close: 'Close',
            reportViolation: 'Report violation',
            profilesTitle: 'Accessibility Profiles',
            profileMotorImpaired: 'Motor impaired',
            profileColorBlind: 'Color blind',
            profileDyslexia: 'Dyslexia',
            profileLowVision: 'Low vision',
            profileCognitive: 'Cognitive & learning',
            profileSeizure: 'Seizure & epileptic',
            profileAdhd: 'ADHD',
        },
        ru: {
            title: 'Панель доступности',
            openToolbar: 'Открыть панель доступности',
            closeToolbar: 'Закрыть панель доступности',
            reset: 'Сбросить настройки',
            keyboardNav: 'Навигация с клавиатуры',
            stopAnimations: 'Отключить анимации',
            monochrome: 'Монохром',
            sepia: 'Сепия',
            highContrast: 'Высокий контраст',
            blackYellow: 'Чёрный и жёлтый',
            invert: 'Инвертировать цвета',
            highlightTitles: 'Выделить заголовки',
            highlightLinks: 'Выделить ссылки',
            tooltipHover: 'Показать alt при наведении',
            tooltipVisible: 'Всегда показывать alt',
            hideImages: 'Скрыть изображения',
            readingMask: 'Маска для чтения',
            readableFonts: 'Читаемый шрифт',
            underlineLinks: 'Подчёркивать ссылки',
            increaseLineHeight: 'Увеличить межстрочный интервал',
            decreaseLineHeight: 'Уменьшить межстрочный интервал',
            increaseLetterSpacing: 'Увеличить межбуквенный интервал',
            decreaseLetterSpacing: 'Уменьшить межбуквенный интервал',
            increaseFont: 'Увеличить шрифт',
            decreaseFont: 'Уменьшить шрифт',
            zoomIn: 'Увеличить масштаб',
            zoomOut: 'Уменьшить масштаб',
            whiteCursor: 'Большой белый курсор',
            blackCursor: 'Большой чёрный курсор',
            switchLang: 'Выбор языка',
            langHe: 'Иврит',
            langEn: 'Английский',
            langRu: 'Русский',
            langEs: 'Испанский',
            langFr: 'Французский',
            langDe: 'Немецкий',
            viewStatement: 'Заявление о доступности',
            statementTitle: 'Заявление о доступности',
            closeStatement: 'Закрыть заявление о доступности',
            close: 'Закрыть',
            reportViolation: 'Сообщить о нарушении',
            profilesTitle: 'Профили доступности',
            profileMotorImpaired: 'Моторные нарушения',
            profileColorBlind: 'Дальтонизм',
            profileDyslexia: 'Дислексия',
            profileLowVision: 'Слабое зрение',
            profileCognitive: 'Когнитивные и обучение',
            profileSeizure: 'Судороги и эпилепсия',
            profileAdhd: 'СДВГ',
        },
        es: {
            title: 'Barra de accesibilidad',
            openToolbar: 'Abrir barra de accesibilidad',
            closeToolbar: 'Cerrar barra de accesibilidad',
            reset: 'Restablecer ajustes',
            keyboardNav: 'Navegación con teclado',
            stopAnimations: 'Detener animaciones',
            monochrome: 'Monocromo',
            sepia: 'Sepia',
            highContrast: 'Alto contraste',
            blackYellow: 'Negro y amarillo',
            invert: 'Invertir colores',
            highlightTitles: 'Resaltar títulos',
            highlightLinks: 'Resaltar enlaces',
            tooltipHover: 'Mostrar alt al pasar',
            tooltipVisible: 'Mostrar alt siempre',
            hideImages: 'Ocultar imágenes',
            readingMask: 'Máscara de lectura',
            readableFonts: 'Fuente legible',
            underlineLinks: 'Subrayar enlaces',
            increaseLineHeight: 'Aumentar interlineado',
            decreaseLineHeight: 'Reducir interlineado',
            increaseLetterSpacing: 'Aumentar espaciado de letras',
            decreaseLetterSpacing: 'Reducir espaciado de letras',
            increaseFont: 'Aumentar fuente',
            decreaseFont: 'Reducir fuente',
            zoomIn: 'Acercar',
            zoomOut: 'Alejar',
            whiteCursor: 'Cursor grande blanco',
            blackCursor: 'Cursor grande negro',
            switchLang: 'Cambiar idioma',
            langHe: 'Hebreo',
            langEn: 'Inglés',
            langRu: 'Ruso',
            langEs: 'Español',
            langFr: 'Francés',
            langDe: 'Alemán',
            viewStatement: 'Declaración de accesibilidad',
            statementTitle: 'Declaración de accesibilidad',
            closeStatement: 'Cerrar declaración de accesibilidad',
            close: 'Cerrar',
            reportViolation: 'Reportar incumplimiento',
            profilesTitle: 'Perfiles de accesibilidad',
            profileMotorImpaired: 'Discapacidad motora',
            profileColorBlind: 'Daltonismo',
            profileDyslexia: 'Dislexia',
            profileLowVision: 'Baja visión',
            profileCognitive: 'Cognitivo y aprendizaje',
            profileSeizure: 'Convulsiones y epilepsia',
            profileAdhd: 'TDAH',
        },
        fr: {
            title: 'Barre d\'accessibilité',
            openToolbar: 'Ouvrir la barre d\'accessibilité',
            closeToolbar: 'Fermer la barre d\'accessibilité',
            reset: 'Réinitialiser les paramètres',
            keyboardNav: 'Navigation clavier',
            stopAnimations: 'Arrêter les animations',
            monochrome: 'Monochrome',
            sepia: 'Sépia',
            highContrast: 'Contraste élevé',
            blackYellow: 'Noir et jaune',
            invert: 'Inverser les couleurs',
            highlightTitles: 'Surligner les titres',
            highlightLinks: 'Surligner les liens',
            tooltipHover: 'Afficher alt au survol',
            tooltipVisible: 'Toujours afficher alt',
            hideImages: 'Masquer les images',
            readingMask: 'Masque de lecture',
            readableFonts: 'Police lisible',
            underlineLinks: 'Souligner les liens',
            increaseLineHeight: 'Augmenter l\'interligne',
            decreaseLineHeight: 'Réduire l\'interligne',
            increaseLetterSpacing: 'Augmenter l\'espacement des lettres',
            decreaseLetterSpacing: 'Réduire l\'espacement des lettres',
            increaseFont: 'Augmenter la police',
            decreaseFont: 'Réduire la police',
            zoomIn: 'Zoom avant',
            zoomOut: 'Zoom arrière',
            whiteCursor: 'Grand curseur blanc',
            blackCursor: 'Grand curseur noir',
            switchLang: 'Changer de langue',
            langHe: 'Hébreu',
            langEn: 'Anglais',
            langRu: 'Russe',
            langEs: 'Espagnol',
            langFr: 'Français',
            langDe: 'Allemand',
            viewStatement: 'Déclaration d\'accessibilité',
            statementTitle: 'Déclaration d\'accessibilité',
            closeStatement: 'Fermer la déclaration d\'accessibilité',
            close: 'Fermer',
            reportViolation: 'Signaler une violation',
            profilesTitle: 'Profils d\'accessibilité',
            profileMotorImpaired: 'Handicap moteur',
            profileColorBlind: 'Daltonisme',
            profileDyslexia: 'Dyslexie',
            profileLowVision: 'Malvoyance',
            profileCognitive: 'Cognitif et apprentissage',
            profileSeizure: 'Crises et épilepsie',
            profileAdhd: 'TDAH',
        },
        de: {
            title: 'Barrierefreiheitsleiste',
            openToolbar: 'Barrierefreiheitsleiste öffnen',
            closeToolbar: 'Barrierefreiheitsleiste schließen',
            reset: 'Einstellungen zurücksetzen',
            keyboardNav: 'Tastaturnavigation',
            stopAnimations: 'Animationen stoppen',
            monochrome: 'Monochrom',
            sepia: 'Sepia',
            highContrast: 'Hoher Kontrast',
            blackYellow: 'Schwarz und Gelb',
            invert: 'Farben invertieren',
            highlightTitles: 'Überschriften hervorheben',
            highlightLinks: 'Links hervorheben',
            tooltipHover: 'Alt-Text bei Hover',
            tooltipVisible: 'Alt-Text immer anzeigen',
            hideImages: 'Bilder ausblenden',
            readingMask: 'Lesemaske',
            readableFonts: 'Lesbare Schrift',
            underlineLinks: 'Links unterstreichen',
            increaseLineHeight: 'Zeilenabstand vergrößern',
            decreaseLineHeight: 'Zeilenabstand verkleinern',
            increaseLetterSpacing: 'Buchstabenabstand vergrößern',
            decreaseLetterSpacing: 'Buchstabenabstand verkleinern',
            increaseFont: 'Schrift vergrößern',
            decreaseFont: 'Schrift verkleinern',
            zoomIn: 'Vergrößern',
            zoomOut: 'Verkleinern',
            whiteCursor: 'Großer weißer Cursor',
            blackCursor: 'Großer schwarzer Cursor',
            switchLang: 'Sprache wechseln',
            langHe: 'Hebräisch',
            langEn: 'Englisch',
            langRu: 'Russisch',
            langEs: 'Spanisch',
            langFr: 'Französisch',
            langDe: 'Deutsch',
            viewStatement: 'Barrierefreiheitserklärung',
            statementTitle: 'Barrierefreiheitserklärung',
            closeStatement: 'Barrierefreiheitserklärung schließen',
            close: 'Schließen',
            reportViolation: 'Verstoß melden',
            profilesTitle: 'Barrierefreiheitsprofile',
            profileMotorImpaired: 'Motorische Einschränkung',
            profileColorBlind: 'Farbenblindheit',
            profileDyslexia: 'Legasthenie',
            profileLowVision: 'Sehbehinderung',
            profileCognitive: 'Kognitiv und Lernen',
            profileSeizure: 'Anfälle und Epilepsie',
            profileAdhd: 'ADHS',
        },
    };

    var FILTER_CLASSES = [
        'a11y-filter-monochrome',
        'a11y-filter-sepia',
        'a11y-filter-high-contrast',
        'a11y-filter-black-yellow',
        'a11y-filter-invert',
    ];

    var CURSOR_CLASSES = ['a11y-cursor-white', 'a11y-cursor-black'];

    var FONT_SCALES = [0.85, 0.92, 1, 1.1, 1.2, 1.35, 1.5];
    var FONT_DEFAULT_INDEX = 2;
    var LINE_HEIGHT_SCALES = [1.2, 1.35, 1.5, 1.65, 1.8, 2, 2.25];
    var LINE_HEIGHT_DEFAULT_INDEX = 2;
    var LETTER_SPACING_SCALES = ['0em', '0.02em', '0.05em', '0.08em', '0.12em', '0.16em', '0.2em'];
    var LETTER_SPACING_DEFAULT_INDEX = 0;
    var ZOOM_CLASSES = ['a11y-zoom--3', 'a11y-zoom--2', 'a11y-zoom--1', null, 'a11y-zoom-1', 'a11y-zoom-2', 'a11y-zoom-3'];
    var ZOOM_DEFAULT_INDEX = 3;

    /**
     * Accessibility profiles — each maps to tools we actually ship.
     * Blind profile omitted (no screen reader tool).
     */
    var PROFILES = [
        {
            id: 'motorImpaired',
            icon: ICONS.profileMotor,
            settings: {
                toggles: { keyboardNav: true, stopAnimations: true, highlightLinks: true },
                fontIndex: 4,
                lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
                letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
                zoomIndex: ZOOM_DEFAULT_INDEX,
                activeFilter: null,
                activeCursor: 'a11y-cursor-black',
            },
        },
        {
            id: 'colorBlind',
            icon: ICONS.profileColorBlind,
            settings: {
                toggles: { highlightLinks: true, underlineLinks: true },
                fontIndex: FONT_DEFAULT_INDEX,
                lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
                letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
                zoomIndex: ZOOM_DEFAULT_INDEX,
                activeFilter: 'a11y-filter-monochrome',
                activeCursor: null,
            },
        },
        {
            id: 'dyslexia',
            icon: ICONS.profileDyslexia,
            settings: {
                toggles: { readableFonts: true, stopAnimations: true },
                fontIndex: 4,
                lineHeightIndex: 4,
                letterSpacingIndex: 3,
                zoomIndex: ZOOM_DEFAULT_INDEX,
                activeFilter: null,
                activeCursor: null,
            },
        },
        {
            id: 'lowVision',
            icon: ICONS.profileLowVision,
            settings: {
                toggles: { highlightTitles: true, highlightLinks: true, tooltipVisible: true },
                fontIndex: 5,
                lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
                letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
                zoomIndex: 5,
                activeFilter: 'a11y-filter-high-contrast',
                activeCursor: 'a11y-cursor-white',
            },
        },
        {
            id: 'cognitive',
            icon: ICONS.profileCognitive,
            settings: {
                toggles: { readableFonts: true, stopAnimations: true, highlightTitles: true, highlightLinks: true, readingMask: true },
                fontIndex: FONT_DEFAULT_INDEX,
                lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
                letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
                zoomIndex: ZOOM_DEFAULT_INDEX,
                activeFilter: 'a11y-filter-sepia',
                activeCursor: null,
            },
        },
        {
            id: 'seizure',
            icon: ICONS.profileSeizure,
            settings: {
                toggles: { stopAnimations: true, hideImages: true },
                fontIndex: FONT_DEFAULT_INDEX,
                lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
                letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
                zoomIndex: ZOOM_DEFAULT_INDEX,
                activeFilter: null,
                activeCursor: null,
            },
        },
        {
            id: 'adhd',
            icon: ICONS.profileAdhd,
            settings: {
                toggles: { readingMask: true, stopAnimations: true },
                fontIndex: FONT_DEFAULT_INDEX,
                lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
                letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
                zoomIndex: ZOOM_DEFAULT_INDEX,
                activeFilter: null,
                activeCursor: null,
            },
        },
    ];

    var defaultState = function () {
        return {
            open: false,
            toggles: {},
            fontIndex: FONT_DEFAULT_INDEX,
            lineHeightIndex: LINE_HEIGHT_DEFAULT_INDEX,
            letterSpacingIndex: LETTER_SPACING_DEFAULT_INDEX,
            zoomIndex: ZOOM_DEFAULT_INDEX,
            activeFilter: null,
            activeCursor: null,
            activeProfile: null,
        };
    };

    var instance = null;

    function A11yWidget(config) {
        this.config = Object.assign({
            lang: 'en',
            position: 'right',
            zIndex: 2147483647,
            triggerBottom: '1rem',
            triggerSide: '1rem',
            autoInit: false,
            cssAuto: true,
            cssUrl: '',
            statement: Object.assign({}, DEFAULT_STATEMENT),
            violationUrl: '',
            violationTarget: '_blank',
            theme: {},
        }, config || {});

        this.config.statement = Object.assign({}, DEFAULT_STATEMENT, this.config.statement || {});
        this.config.theme = Object.assign({}, this.config.theme || {});
        this.lang = I18N[this.config.lang] ? this.config.lang : 'en';
        this.t = I18N[this.lang];
        this.state = this.loadState();
        this.statementOpen = false;
        this.profilesExpanded = true;
        this.root = null;
        this.tooltipEl = null;
        this.readingMaskEl = null;
        this.lastMouseY = null;
        this.boundKeydown = this.onKeydown.bind(this);
        this.boundImgOver = this.onImgMouseover.bind(this);
        this.boundImgOut = this.onImgMouseout.bind(this);
        this.boundImgMove = this.onImgMousemove.bind(this);
        this.boundReadingMaskMove = this.onReadingMaskMove.bind(this);
        this.boundReadingMaskScroll = this.onReadingMaskScroll.bind(this);
    }

    A11yWidget.prototype.loadState = function () {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                var parsed = Object.assign(defaultState(), JSON.parse(raw));
                if (parsed.lang && I18N[parsed.lang]) {
                    this.lang = parsed.lang;
                    this.t = I18N[parsed.lang];
                }
                return parsed;
            }
        } catch (e) { /* ignore */ }
        return defaultState();
    };

    A11yWidget.prototype.saveState = function () {
        try {
            var toSave = Object.assign({}, this.state, { open: false, lang: this.lang });
            localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
        } catch (e) { /* ignore */ }
    };

    A11yWidget.prototype.injectStyles = function () {
        if (this.config.cssAuto === false) {
            return;
        }

        if (document.getElementById('a11y-widget-styles')) {
            return;
        }

        var cssUrl = this.config.cssUrl || this.resolveAssetUrl('a11y-widget.css');
        var existing = document.querySelector('link[rel="stylesheet"][href*="a11y-widget"]');
        if (existing) {
            return;
        }

        var link = document.createElement('link');
        link.id = 'a11y-widget-styles';
        link.rel = 'stylesheet';
        link.href = cssUrl;
        document.head.appendChild(link);
    };

    A11yWidget.prototype.applyTheme = function () {
        if (!this.root) return;

        var theme = this.config.theme || {};
        var root = this.root;

        if (theme.primary) {
            root.style.setProperty('--a11y-theme-trigger', theme.primary);
            root.style.setProperty('--a11y-theme-heading', theme.primary);
            root.style.setProperty('--a11y-theme-accent-fg', theme.primary);
        }
        if (theme.primaryHover) {
            root.style.setProperty('--a11y-theme-trigger-hover', theme.primaryHover);
        }
        if (theme.secondary) {
            root.style.setProperty('--a11y-theme-header', theme.secondary);
        }
        if (theme.secondaryHover) {
            root.style.setProperty('--a11y-theme-header-hover', theme.secondaryHover);
        }
        if (theme.accent) {
            root.style.setProperty('--a11y-theme-accent-bg', theme.accent);
        }
    };

    A11yWidget.prototype.resolveAssetUrl = function (filename) {
        var script = document.currentScript || document.querySelector('script[src*="a11y-widget"]');
        if (script && script.src) {
            return script.src.replace(/[^/]+$/, filename);
        }
        return '/vendor/a11y-widget/' + filename;
    };

    A11yWidget.prototype.buildTools = function () {
        var self = this;
        return [
            { id: 'keyboardNav', type: 'toggle', bodyClass: 'a11y-keyboard-nav', icon: ICONS.keyboard },
            { id: 'stopAnimations', type: 'toggle', bodyClass: 'a11y-disable-animations', icon: ICONS.animation },
            { id: 'monochrome', type: 'filter', filter: 'a11y-filter-monochrome', icon: ICONS.contrast },
            { id: 'sepia', type: 'filter', filter: 'a11y-filter-sepia', icon: ICONS.contrast },
            { id: 'highContrast', type: 'filter', filter: 'a11y-filter-high-contrast', icon: ICONS.contrast },
            { id: 'blackYellow', type: 'filter', filter: 'a11y-filter-black-yellow', icon: ICONS.contrast },
            { id: 'invert', type: 'filter', filter: 'a11y-filter-invert', icon: ICONS.contrast },
            { id: 'highlightTitles', type: 'toggle', bodyClass: 'a11y-highlight-titles', icon: ICONS.title },
            { id: 'highlightLinks', type: 'toggle', bodyClass: 'a11y-highlight-links', icon: ICONS.link },
            { id: 'tooltipHover', type: 'toggle', handler: 'tooltipHover', icon: ICONS.image },
            { id: 'tooltipVisible', type: 'toggle', bodyClass: 'a11y-tooltip-visible', icon: ICONS.image },
            { id: 'hideImages', type: 'toggle', bodyClass: 'a11y-hide-images', icon: ICONS.hideImages },
            { id: 'readingMask', type: 'toggle', handler: 'readingMask', icon: ICONS.readingMask },
            { id: 'readableFonts', type: 'toggle', bodyClass: 'a11y-readable-fonts', icon: ICONS.font },
            { id: 'underlineLinks', type: 'toggle', bodyClass: 'a11y-underline-links', icon: ICONS.link },
            { id: 'increaseLineHeight', type: 'action', handler: 'increaseLineHeight', icon: ICONS.plus },
            { id: 'decreaseLineHeight', type: 'action', handler: 'decreaseLineHeight', icon: ICONS.minus },
            { id: 'increaseLetterSpacing', type: 'action', handler: 'increaseLetterSpacing', icon: ICONS.spacing },
            { id: 'decreaseLetterSpacing', type: 'action', handler: 'decreaseLetterSpacing', icon: ICONS.spacing },
            { id: 'increaseFont', type: 'action', handler: 'increaseFont', icon: ICONS.plus },
            { id: 'decreaseFont', type: 'action', handler: 'decreaseFont', icon: ICONS.minus },
            { id: 'zoomIn', type: 'action', handler: 'zoomIn', icon: ICONS.zoomIn },
            { id: 'zoomOut', type: 'action', handler: 'zoomOut', icon: ICONS.zoomOut },
            { id: 'whiteCursor', type: 'cursor', cursor: 'a11y-cursor-white', icon: ICONS.cursor },
            { id: 'blackCursor', type: 'cursor', cursor: 'a11y-cursor-black', icon: ICONS.cursor },
            { id: 'viewStatement', type: 'statement', icon: ICONS.document },
        ].map(function (tool) {
            tool.label = self.t[tool.id];
            return tool;
        });
    };

    A11yWidget.prototype.buildFooterHtml = function () {
        var violationBtn = this.config.violationUrl
            ? '        <button id="a11y-widget-violation" type="button">' + this.escapeHtml(this.t.reportViolation) + '</button>\n'
            : '';
        return ''
            + '    <div id="a11y-widget-footer">\n'
            + '      <div id="a11y-widget-footer-actions">\n'
            + '        <button id="a11y-widget-statement" type="button">' + this.escapeHtml(this.t.viewStatement) + '</button>\n'
            + violationBtn
            + '      </div>\n'
            + '      <button id="a11y-widget-reset" type="button">' + this.escapeHtml(this.t.reset) + '</button>\n'
            + '    </div>\n';
    };

    A11yWidget.prototype.buildLangSwitcherHtml = function () {
        var self = this;
        var options = LANG_OPTIONS.map(function (opt) {
            var labelKey = 'lang' + opt.code.charAt(0).toUpperCase() + opt.code.slice(1);
            var label = self.t[labelKey] || opt.short;
            var selected = opt.code === self.lang ? ' selected' : '';
            return '<option value="' + opt.code + '"' + selected + ' aria-label="' + self.escapeAttr(label) + '">' + self.escapeHtml(opt.short) + '</option>';
        }).join('');
        return '<select id="a11y-widget-lang-select" class="a11y-lang-select" aria-label="' + this.escapeAttr(this.t.switchLang) + '">' + options + '</select>';
    };

    A11yWidget.prototype.render = function () {
        if (document.getElementById(WIDGET_ID)) {
            this.root = document.getElementById(WIDGET_ID);
            return;
        }

        var positionClass = this.config.position === 'left' ? 'a11y-position-left' : 'a11y-position-right';
        var rtlClass = this.lang === 'he' ? 'a11y-rtl' : '';

        var html = ''
            + '<div id="' + WIDGET_ID + '" class="' + positionClass + ' ' + rtlClass + '" role="region" aria-label="' + this.escapeAttr(this.t.title) + '">'
            + '  <button id="a11y-widget-trigger" type="button" aria-expanded="false" aria-controls="a11y-widget-panel" aria-label="' + this.escapeAttr(this.t.openToolbar) + '">'
            +        ICONS.trigger
            + '  </button>'
            + '  <div id="a11y-widget-panel" role="dialog" aria-modal="true" aria-label="' + this.escapeAttr(this.t.title) + '">'
            + '    <div id="a11y-widget-header">'
            + '      <h2 id="a11y-widget-title">' + this.escapeHtml(this.t.title) + '</h2>'
            + '      <div id="a11y-widget-header-actions">'
            + '        <div id="a11y-widget-lang" role="group" aria-label="' + this.escapeAttr(this.t.switchLang) + '">'
            +              this.buildLangSwitcherHtml()
            + '        </div>'
            + '        <button id="a11y-widget-close" type="button" aria-label="' + this.escapeAttr(this.t.closeToolbar) + '">' + ICONS.close + '</button>'
            + '      </div>'
            + '    </div>'
            + '    <div id="a11y-widget-body">'
            + '      <div id="a11y-widget-profiles-section">'
            + '        <button id="a11y-widget-profiles-toggle" type="button" aria-expanded="true" aria-controls="a11y-widget-profiles">'
            +            ICONS.accessibility
            + '          <span id="a11y-widget-profiles-title">' + this.escapeHtml(this.t.profilesTitle) + '</span>'
            + '          <span class="a11y-profiles-chevron">' + ICONS.chevronDown + '</span>'
            + '        </button>'
            + '        <div id="a11y-widget-profiles" role="group" aria-label="' + this.escapeAttr(this.t.profilesTitle) + '"></div>'
            + '      </div>'
            + '      <div id="a11y-widget-tools" role="group"></div>'
            + '    </div>\n'
            + this.buildFooterHtml()
            + '  </div>\n'
            + '  <div id="a11y-widget-statement-backdrop" class="a11y-statement-hidden" aria-hidden="true"></div>'
            + '  <div id="a11y-widget-statement-modal" class="a11y-statement-hidden" role="dialog" aria-modal="true" aria-labelledby="a11y-widget-statement-title">'
            + '    <div id="a11y-widget-statement-header">'
            + '      <h2 id="a11y-widget-statement-title">' + this.escapeHtml(this.t.statementTitle) + '</h2>'
            + '      <button id="a11y-widget-statement-close" type="button" class="a11y-statement-close-btn" aria-label="' + this.escapeAttr(this.t.closeStatement) + '">' + ICONS.close + '</button>'
            + '    </div>'
            + '    <div id="a11y-widget-statement-body"></div>'
            + '    <div id="a11y-widget-statement-footer">'
            + '      <button id="a11y-widget-statement-footer-close" type="button" class="a11y-statement-close-btn">' + this.escapeHtml(this.t.close) + '</button>'
            + '    </div>'
            + '  </div>'
            + '</div>';

        document.body.insertAdjacentHTML('beforeend', html);
        this.root = document.getElementById(WIDGET_ID);
        this.root.style.zIndex = String(this.config.zIndex);
        this.root.style.setProperty('--a11y-trigger-bottom', this.config.triggerBottom);
        this.root.style.setProperty('--a11y-trigger-side', this.config.triggerSide);

        this.renderProfiles();
        this.renderTools();
        this.bindEvents();
        this.applyTheme();
        this.updateUiLang();
    };

    A11yWidget.prototype.profileI18nKey = function (profileId) {
        return 'profile' + profileId.charAt(0).toUpperCase() + profileId.slice(1);
    };

    A11yWidget.prototype.buildProfiles = function () {
        var self = this;
        return PROFILES.map(function (profile) {
            var key = self.profileI18nKey(profile.id);
            return {
                id: profile.id,
                icon: profile.icon,
                label: self.t[key] || profile.id,
            };
        });
    };

    A11yWidget.prototype.renderProfiles = function () {
        var container = document.getElementById('a11y-widget-profiles');
        if (!container) return;

        container.innerHTML = '';
        var self = this;

        this.buildProfiles().forEach(function (profile) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'a11y-profile-btn';
            btn.dataset.profileId = profile.id;
            btn.innerHTML = profile.icon + '<span class="a11y-profile-label">' + self.escapeHtml(profile.label) + '</span>';
            var isActive = self.state.activeProfile === profile.id;
            btn.classList.toggle('a11y-active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            container.appendChild(btn);
        });
    };

    A11yWidget.prototype.clearAccessibilityEffects = function () {
        FILTER_CLASSES.forEach(function (cls) {
            document.body.classList.remove(cls);
        });
        CURSOR_CLASSES.forEach(function (cls) {
            document.body.classList.remove(cls);
        });
        document.body.classList.remove(
            'a11y-keyboard-nav', 'a11y-disable-animations', 'a11y-highlight-titles',
            'a11y-highlight-links', 'a11y-tooltip-visible', 'a11y-hide-images',
            'a11y-readable-fonts', 'a11y-underline-links'
        );

        ZOOM_CLASSES.forEach(function (cls) {
            if (cls) document.documentElement.classList.remove(cls);
        });
        document.documentElement.classList.remove('a11y-font-scale', 'a11y-text-spacing');
        document.documentElement.style.removeProperty('--a11y-font-scale');
        document.documentElement.style.removeProperty('--a11y-line-height');
        document.documentElement.style.removeProperty('--a11y-letter-spacing');

        this.syncTooltipHover(false);
        this.syncReadingMask(false);
    };

    A11yWidget.prototype.applyProfile = function (profileId) {
        var profile = null;
        for (var i = 0; i < PROFILES.length; i++) {
            if (PROFILES[i].id === profileId) {
                profile = PROFILES[i];
                break;
            }
        }
        if (!profile) return;

        var panelOpen = this.state.open;

        if (this.state.activeProfile === profileId) {
            this.clearAccessibilityEffects();
            this.state = defaultState();
            this.state.open = panelOpen;
        } else {
            this.clearAccessibilityEffects();
            this.state = defaultState();
            this.state.open = panelOpen;
            this.state.activeProfile = profileId;
            this.state.toggles = Object.assign({}, profile.settings.toggles);
            this.state.fontIndex = profile.settings.fontIndex;
            this.state.lineHeightIndex = profile.settings.lineHeightIndex;
            this.state.letterSpacingIndex = profile.settings.letterSpacingIndex;
            this.state.zoomIndex = profile.settings.zoomIndex;
            this.state.activeFilter = profile.settings.activeFilter;
            this.state.activeCursor = profile.settings.activeCursor;
            this.applyState();
        }

        this.renderProfiles();
        this.renderTools();
        this.saveState();
    };

    A11yWidget.prototype.updateUiLang = function () {
        if (!this.root) return;

        this.root.classList.toggle('a11y-rtl', this.lang === 'he');
        this.root.setAttribute('aria-label', this.t.title);

        var title = document.getElementById('a11y-widget-title');
        var panel = document.getElementById('a11y-widget-panel');
        var resetBtn = document.getElementById('a11y-widget-reset');
        var statementBtn = document.getElementById('a11y-widget-statement');
        var violationBtn = document.getElementById('a11y-widget-violation');
        var closeBtn = document.getElementById('a11y-widget-close');
        var trigger = document.getElementById('a11y-widget-trigger');
        var langGroup = document.getElementById('a11y-widget-lang');
        var statementTitle = document.getElementById('a11y-widget-statement-title');
        var statementClose = document.getElementById('a11y-widget-statement-close');
        var statementFooterClose = document.getElementById('a11y-widget-statement-footer-close');

        if (title) title.textContent = this.t.title;
        if (panel) panel.setAttribute('aria-label', this.t.title);
        if (resetBtn) resetBtn.textContent = this.t.reset;
        if (statementBtn) statementBtn.textContent = this.t.viewStatement;
        if (violationBtn) violationBtn.textContent = this.t.reportViolation;
        if (statementTitle) statementTitle.textContent = this.t.statementTitle;
        if (statementClose) statementClose.setAttribute('aria-label', this.t.closeStatement);
        if (statementFooterClose) statementFooterClose.textContent = this.t.close;
        if (closeBtn) closeBtn.setAttribute('aria-label', this.t.closeToolbar);
        if (langGroup) langGroup.setAttribute('aria-label', this.t.switchLang);
        if (trigger) {
            trigger.setAttribute('aria-label', this.state.open ? this.t.closeToolbar : this.t.openToolbar);
        }

        var profilesTitle = document.getElementById('a11y-widget-profiles-title');
        var profilesGroup = document.getElementById('a11y-widget-profiles');
        if (profilesTitle) profilesTitle.textContent = this.t.profilesTitle;
        if (profilesGroup) profilesGroup.setAttribute('aria-label', this.t.profilesTitle);

        var langSelect = document.getElementById('a11y-widget-lang-select');
        if (langSelect) {
            langSelect.value = this.lang;
            langSelect.setAttribute('aria-label', this.t.switchLang);
        }

        this.renderProfiles();
        this.renderTools();
        if (this.statementOpen) {
            this.renderStatementContent();
        }
    };

    A11yWidget.prototype.renderStatementContent = function () {
        var body = document.getElementById('a11y-widget-statement-body');
        if (!body) return;
        body.innerHTML = buildStatementHtml(this.lang, this.config.statement);
    };

    A11yWidget.prototype.openStatement = function () {
        this.statementOpen = true;
        this.renderStatementContent();

        var backdrop = document.getElementById('a11y-widget-statement-backdrop');
        var modal = document.getElementById('a11y-widget-statement-modal');
        if (backdrop) {
            backdrop.classList.remove('a11y-statement-hidden');
            backdrop.setAttribute('aria-hidden', 'false');
        }
        if (modal) {
            modal.classList.remove('a11y-statement-hidden');
            modal.setAttribute('aria-hidden', 'false');
        }

        var closeBtn = document.getElementById('a11y-widget-statement-close');
        if (closeBtn) closeBtn.focus();
    };

    A11yWidget.prototype.closeStatement = function () {
        this.statementOpen = false;

        var backdrop = document.getElementById('a11y-widget-statement-backdrop');
        var modal = document.getElementById('a11y-widget-statement-modal');
        if (backdrop) {
            backdrop.classList.add('a11y-statement-hidden');
            backdrop.setAttribute('aria-hidden', 'true');
        }
        if (modal) {
            modal.classList.add('a11y-statement-hidden');
            modal.setAttribute('aria-hidden', 'true');
        }
    };

    A11yWidget.prototype.switchLang = function (lang) {
        if (!I18N[lang] || this.lang === lang) return;
        this.lang = lang;
        this.config.lang = lang;
        this.t = I18N[lang];
        this.updateUiLang();
        this.saveState();
    };

    A11yWidget.prototype.renderTools = function () {
        var container = document.getElementById('a11y-widget-tools');
        if (!container) return;

        container.innerHTML = '';
        var tools = this.buildTools();
        var self = this;

        tools.forEach(function (tool) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'a11y-tool-btn';
            btn.dataset.toolId = tool.id;
            btn.innerHTML = tool.icon + '<span class="a11y-tool-label">' + self.escapeHtml(tool.label) + '</span>';
            btn.setAttribute('aria-pressed', self.isToolActive(tool) ? 'true' : 'false');
            if (self.isToolActive(tool)) {
                btn.classList.add('a11y-active');
            }
            container.appendChild(btn);
        });
    };

    A11yWidget.prototype.isToolActive = function (tool) {
        if (tool.type === 'toggle') {
            return !!this.state.toggles[tool.id];
        }
        if (tool.type === 'filter') {
            return this.state.activeFilter === tool.filter;
        }
        if (tool.type === 'cursor') {
            return this.state.activeCursor === tool.cursor;
        }
        return false;
    };

    A11yWidget.prototype.bindEvents = function () {
        var self = this;
        var trigger = document.getElementById('a11y-widget-trigger');
        var closeBtn = document.getElementById('a11y-widget-close');
        var resetBtn = document.getElementById('a11y-widget-reset');
        var statementBtn = document.getElementById('a11y-widget-statement');
        var violationBtn = document.getElementById('a11y-widget-violation');
        var tools = document.getElementById('a11y-widget-tools');
        var profiles = document.getElementById('a11y-widget-profiles');
        var profilesToggle = document.getElementById('a11y-widget-profiles-toggle');
        var statementBackdrop = document.getElementById('a11y-widget-statement-backdrop');
        var statementModal = document.getElementById('a11y-widget-statement-modal');

        trigger.addEventListener('click', function () {
            self.togglePanel();
        });

        closeBtn.addEventListener('click', function () {
            self.setPanelOpen(false);
        });

        resetBtn.addEventListener('click', function () {
            self.resetAll();
        });

        if (statementBtn) {
            statementBtn.addEventListener('click', function () {
                self.openStatement();
            });
        }

        if (violationBtn) {
            violationBtn.addEventListener('click', function () {
                self.openViolationReport();
            });
        }

        if (statementModal) {
            statementModal.addEventListener('click', function (event) {
                if (event.target.closest('.a11y-statement-close-btn')) {
                    self.closeStatement();
                }
            });
        }

        if (statementBackdrop) {
            statementBackdrop.addEventListener('click', function () {
                self.closeStatement();
            });
        }

        var langSelect = document.getElementById('a11y-widget-lang-select');
        if (langSelect) {
            langSelect.addEventListener('change', function () {
                self.switchLang(langSelect.value);
            });
        }

        if (profilesToggle && profiles) {
            profilesToggle.addEventListener('click', function () {
                self.profilesExpanded = !self.profilesExpanded;
                profiles.classList.toggle('a11y-collapsed', !self.profilesExpanded);
                profilesToggle.classList.toggle('a11y-collapsed', !self.profilesExpanded);
                profilesToggle.setAttribute('aria-expanded', self.profilesExpanded ? 'true' : 'false');
            });
        }

        if (profiles) {
            profiles.addEventListener('click', function (event) {
                var btn = event.target.closest('.a11y-profile-btn');
                if (!btn || !btn.dataset.profileId) return;
                self.applyProfile(btn.dataset.profileId);
            });
        }

        tools.addEventListener('click', function (event) {
            var btn = event.target.closest('.a11y-tool-btn');
            if (!btn) return;
            var toolId = btn.dataset.toolId;
            var tool = self.buildTools().find(function (t) { return t.id === toolId; });
            if (tool) self.handleTool(tool, btn);
        });

        document.addEventListener('keydown', this.boundKeydown);
    };

    A11yWidget.prototype.openViolationReport = function () {
        if (!this.config.violationUrl) return;
        var target = this.config.violationTarget || '_blank';
        if (target === '_self') {
            window.location.href = this.config.violationUrl;
        } else {
            window.open(this.config.violationUrl, target, 'noopener,noreferrer');
        }
    };

    A11yWidget.prototype.onKeydown = function (event) {
        var mod = event.ctrlKey || event.metaKey;

        if (mod && (event.key === '+' || event.key === '=' || event.code === 'Equal')) {
            event.preventDefault();
            this.adjustFont(1);
            return;
        }
        if (mod && (event.key === '-' || event.code === 'Minus')) {
            event.preventDefault();
            this.adjustFont(-1);
            return;
        }
        if (mod && (event.key === '0' || event.code === 'Digit0')) {
            event.preventDefault();
            this.resetFontSize();
            return;
        }

        if (event.key === 'Escape') {
            if (this.statementOpen) {
                this.closeStatement();
                return;
            }
            if (this.state.open) {
                this.setPanelOpen(false);
            } else {
                this.setPanelOpen(true);
            }
        }
    };

    A11yWidget.prototype.resetFontSize = function () {
        this.state.fontIndex = FONT_DEFAULT_INDEX;
        this.applyFontScale();
    };

    A11yWidget.prototype.applyFontScale = function () {
        document.documentElement.classList.add('a11y-font-scale');
        document.documentElement.style.setProperty('--a11y-font-scale', String(FONT_SCALES[this.state.fontIndex]));
        this.saveState();
    };

    A11yWidget.prototype.togglePanel = function () {
        this.setPanelOpen(!this.state.open);
    };

    A11yWidget.prototype.setPanelOpen = function (open) {
        this.state.open = open;
        this.root.classList.toggle('a11y-open', open);

        var trigger = document.getElementById('a11y-widget-trigger');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        trigger.setAttribute('aria-label', open ? this.t.closeToolbar : this.t.openToolbar);

        if (open) {
            var firstTool = this.root.querySelector('.a11y-tool-btn');
            if (firstTool) firstTool.focus();
        }
    };

    A11yWidget.prototype.handleTool = function (tool, btn) {
        if (this.state.activeProfile) {
            this.state.activeProfile = null;
            this.renderProfiles();
        }

        if (tool.type === 'toggle') {
            this.state.toggles[tool.id] = !this.state.toggles[tool.id];
            if (tool.bodyClass) {
                document.body.classList.toggle(tool.bodyClass, this.state.toggles[tool.id]);
            }
            if (tool.handler === 'tooltipHover') {
                this.syncTooltipHover(this.state.toggles[tool.id]);
            }
            if (tool.handler === 'readingMask') {
                this.syncReadingMask(this.state.toggles[tool.id]);
            }
        } else if (tool.type === 'filter') {
            if (this.state.activeFilter === tool.filter) {
                this.state.activeFilter = null;
            } else {
                this.state.activeFilter = tool.filter;
            }
            this.applyFilters();
        } else if (tool.type === 'cursor') {
            if (this.state.activeCursor === tool.cursor) {
                this.state.activeCursor = null;
            } else {
                this.state.activeCursor = tool.cursor;
            }
            this.applyCursors();
        } else if (tool.type === 'action') {
            if (tool.handler === 'increaseFont') this.adjustFont(1);
            if (tool.handler === 'decreaseFont') this.adjustFont(-1);
            if (tool.handler === 'increaseLineHeight') this.adjustLineHeight(1);
            if (tool.handler === 'decreaseLineHeight') this.adjustLineHeight(-1);
            if (tool.handler === 'increaseLetterSpacing') this.adjustLetterSpacing(1);
            if (tool.handler === 'decreaseLetterSpacing') this.adjustLetterSpacing(-1);
            if (tool.handler === 'zoomIn') this.adjustZoom(1);
            if (tool.handler === 'zoomOut') this.adjustZoom(-1);
        } else if (tool.type === 'statement') {
            this.openStatement();
            return;
        }

        var active = this.isToolActive(tool);
        btn.classList.toggle('a11y-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');

        this.saveState();
    };

    A11yWidget.prototype.applyFilters = function () {
        var self = this;
        FILTER_CLASSES.forEach(function (cls) {
            document.body.classList.remove(cls);
        });
        if (this.state.activeFilter) {
            document.body.classList.add(this.state.activeFilter);
        }
        this.renderTools();
    };

    A11yWidget.prototype.applyCursors = function () {
        CURSOR_CLASSES.forEach(function (cls) {
            document.body.classList.remove(cls);
        });
        if (this.state.activeCursor) {
            document.body.classList.add(this.state.activeCursor);
        }
        this.renderTools();
    };

    A11yWidget.prototype.adjustFont = function (delta) {
        this.state.fontIndex = Math.max(0, Math.min(FONT_SCALES.length - 1, this.state.fontIndex + delta));
        this.applyFontScale();
    };

    A11yWidget.prototype.adjustLineHeight = function (delta) {
        this.state.lineHeightIndex = Math.max(0, Math.min(LINE_HEIGHT_SCALES.length - 1, this.state.lineHeightIndex + delta));
        this.applyTextSpacing();
    };

    A11yWidget.prototype.adjustLetterSpacing = function (delta) {
        this.state.letterSpacingIndex = Math.max(0, Math.min(LETTER_SPACING_SCALES.length - 1, this.state.letterSpacingIndex + delta));
        this.applyTextSpacing();
    };

    A11yWidget.prototype.applyTextSpacing = function () {
        document.documentElement.classList.add('a11y-text-spacing');
        document.documentElement.style.setProperty('--a11y-line-height', String(LINE_HEIGHT_SCALES[this.state.lineHeightIndex]));
        document.documentElement.style.setProperty('--a11y-letter-spacing', LETTER_SPACING_SCALES[this.state.letterSpacingIndex]);
        this.saveState();
    };

    A11yWidget.prototype.adjustZoom = function (delta) {
        this.state.zoomIndex = Math.max(0, Math.min(ZOOM_CLASSES.length - 1, this.state.zoomIndex + delta));
        ZOOM_CLASSES.forEach(function (cls) {
            if (cls) document.documentElement.classList.remove(cls);
        });
        var cls = ZOOM_CLASSES[this.state.zoomIndex];
        if (cls) document.documentElement.classList.add(cls);
        this.saveState();
    };

    A11yWidget.prototype.syncTooltipHover = function (enabled) {
        if (enabled) {
            document.addEventListener('mouseover', this.boundImgOver, true);
            document.addEventListener('mouseout', this.boundImgOut, true);
            document.addEventListener('mousemove', this.boundImgMove, true);
        } else {
            document.removeEventListener('mouseover', this.boundImgOver, true);
            document.removeEventListener('mouseout', this.boundImgOut, true);
            document.removeEventListener('mousemove', this.boundImgMove, true);
            this.hideTooltip();
        }
    };

    A11yWidget.prototype.onImgMouseover = function (event) {
        if (!this.state.toggles.tooltipHover) return;
        var img = event.target.closest('img[alt]');
        if (!img || !img.alt || this.root.contains(img)) return;
        this.showTooltip(img.alt, event.clientX, event.clientY);
    };

    A11yWidget.prototype.onImgMousemove = function (event) {
        if (this.tooltipEl) {
            this.positionTooltip(event.clientX, event.clientY);
        }
    };

    A11yWidget.prototype.onImgMouseout = function (event) {
        var img = event.target.closest('img[alt]');
        if (img) this.hideTooltip();
    };

    A11yWidget.prototype.showTooltip = function (text, x, y) {
        if (!this.tooltipEl) {
            this.tooltipEl = document.createElement('div');
            this.tooltipEl.className = 'a11y-img-tooltip';
            this.tooltipEl.setAttribute('role', 'tooltip');
            document.body.appendChild(this.tooltipEl);
        }
        this.tooltipEl.textContent = text;
        this.tooltipEl.style.display = 'block';
        this.positionTooltip(x, y);
    };

    A11yWidget.prototype.positionTooltip = function (x, y) {
        if (!this.tooltipEl) return;
        var offset = 12;
        this.tooltipEl.style.left = (x + offset) + 'px';
        this.tooltipEl.style.top = (y + offset) + 'px';
    };

    A11yWidget.prototype.hideTooltip = function () {
        if (this.tooltipEl) {
            this.tooltipEl.style.display = 'none';
        }
    };

    A11yWidget.prototype.syncReadingMask = function (enabled) {
        if (enabled) {
            if (!this.readingMaskEl) {
                this.readingMaskEl = document.createElement('div');
                this.readingMaskEl.id = 'a11y-reading-mask';
                this.readingMaskEl.setAttribute('aria-hidden', 'true');
                document.body.appendChild(this.readingMaskEl);
            }
            document.addEventListener('mousemove', this.boundReadingMaskMove);
            document.addEventListener('scroll', this.boundReadingMaskScroll, true);
            this.updateReadingMaskPosition(this.lastMouseY != null ? this.lastMouseY : window.innerHeight / 2);
        } else {
            document.removeEventListener('mousemove', this.boundReadingMaskMove);
            document.removeEventListener('scroll', this.boundReadingMaskScroll, true);
            if (this.readingMaskEl) {
                this.readingMaskEl.remove();
                this.readingMaskEl = null;
            }
        }
    };

    A11yWidget.prototype.onReadingMaskMove = function (event) {
        this.lastMouseY = event.clientY;
        this.updateReadingMaskPosition(event.clientY);
    };

    A11yWidget.prototype.onReadingMaskScroll = function () {
        if (this.lastMouseY != null) {
            this.updateReadingMaskPosition(this.lastMouseY);
        }
    };

    A11yWidget.prototype.updateReadingMaskPosition = function (y) {
        if (!this.readingMaskEl) return;
        var bandHeight = 120;
        var top = y - bandHeight / 2;
        top = Math.max(0, Math.min(window.innerHeight - bandHeight, top));
        this.readingMaskEl.style.top = top + 'px';
        this.readingMaskEl.style.height = bandHeight + 'px';
    };

    A11yWidget.prototype.applyState = function () {
        var self = this;
        var tools = this.buildTools();

        tools.forEach(function (tool) {
            if (tool.type === 'toggle' && self.state.toggles[tool.id]) {
                if (tool.bodyClass) document.body.classList.add(tool.bodyClass);
                if (tool.handler === 'tooltipHover') self.syncTooltipHover(true);
                if (tool.handler === 'readingMask') self.syncReadingMask(true);
            }
        });

        if (this.state.activeFilter) {
            document.body.classList.add(this.state.activeFilter);
        }

        if (this.state.activeCursor) {
            document.body.classList.add(this.state.activeCursor);
        }

        document.documentElement.classList.add('a11y-font-scale');
        document.documentElement.style.setProperty('--a11y-font-scale', String(FONT_SCALES[this.state.fontIndex]));

        this.applyTextSpacing();

        ZOOM_CLASSES.forEach(function (cls) {
            if (cls) document.documentElement.classList.remove(cls);
        });
        var zoomCls = ZOOM_CLASSES[this.state.zoomIndex];
        if (zoomCls) document.documentElement.classList.add(zoomCls);
    };

    A11yWidget.prototype.resetAll = function () {
        this.clearAccessibilityEffects();

        this.state = defaultState();
        this.saveState();

        if (this.root) {
            this.renderProfiles();
            this.renderTools();
        }
    };

    A11yWidget.prototype.destroy = function () {
        this.syncTooltipHover(false);
        this.syncReadingMask(false);
        this.closeStatement();
        document.removeEventListener('keydown', this.boundKeydown);
        this.resetAll();
        if (this.tooltipEl) this.tooltipEl.remove();
        if (this.root) this.root.remove();
        this.root = null;
        instance = null;
    };

    A11yWidget.prototype.escapeHtml = function (str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    };

    A11yWidget.prototype.escapeAttr = function (str) {
        return this.escapeHtml(str).replace(/'/g, '&#39;');
    };

    A11yWidget.prototype.init = function () {
        if (document.body) {
            this.injectStyles();
            this.render();
            this.applyState();
        } else {
            document.addEventListener('DOMContentLoaded', this.init.bind(this));
        }
        return this;
    };

    function parseThemeFromDataset(dataset) {
        return {
            primary: dataset.themePrimary || '',
            primaryHover: dataset.themePrimaryHover || '',
            secondary: dataset.themeSecondary || '',
            secondaryHover: dataset.themeSecondaryHover || '',
            accent: dataset.themeAccent || '',
        };
    }

    function parseConfigFromScript(script) {
        if (!script) return {};

        return {
            lang: script.dataset.lang || (document.documentElement.lang || 'en').substring(0, 2),
            position: script.dataset.position || 'right',
            cssUrl: script.dataset.cssUrl || '',
            cssAuto: script.dataset.cssAuto !== 'false',
            triggerBottom: script.dataset.triggerBottom || '1rem',
            triggerSide: script.dataset.triggerSide || '1rem',
            zIndex: script.dataset.zIndex ? Number(script.dataset.zIndex) : undefined,
            theme: parseThemeFromDataset(script.dataset),
            statement: {
                coordinatorName: script.dataset.statementCoordinatorName || '',
                coordinatorEmail: script.dataset.statementCoordinatorEmail || '',
                lastUpdated: script.dataset.statementUpdated || DEFAULT_STATEMENT.lastUpdated,
            },
            violationUrl: script.dataset.violationUrl || '',
            violationTarget: script.dataset.violationTarget || '_blank',
        };
    }

    var CONFIG_OPTIONS = [
        { attr: 'data-auto-init', type: 'boolean', default: 'true', description: 'Automatically initialize the widget when the script loads. Set to "false" for manual A11yWidget.init().' },
        { attr: 'data-lang', type: 'string', default: 'en', description: 'Initial language: en, he, ru, es, fr, or de.' },
        { attr: 'data-position', type: 'string', default: 'right', description: 'Toolbar position: left or right.' },
        { attr: 'data-trigger-bottom', type: 'string', default: '1rem', description: 'Distance from the bottom of the viewport (CSS length).' },
        { attr: 'data-trigger-side', type: 'string', default: '1rem', description: 'Distance from the left or right edge (CSS length).' },
        { attr: 'data-css-auto', type: 'boolean', default: 'true', description: 'Auto-inject a11y-widget.css from the same folder as the script. Set to "false" if you host styles yourself.' },
        { attr: 'data-css-url', type: 'string', default: '(auto)', description: 'Custom stylesheet URL. Defaults to a11y-widget.css next to the script file.' },
        { attr: 'data-theme-primary', type: 'color', default: '(built-in)', description: 'Primary brand color — trigger button, accents, active tool borders.' },
        { attr: 'data-theme-primary-hover', type: 'color', default: '(built-in)', description: 'Primary hover color for the trigger button.' },
        { attr: 'data-theme-secondary', type: 'color', default: '(built-in)', description: 'Secondary color — toolbar header and accessibility statement modal.' },
        { attr: 'data-theme-secondary-hover', type: 'color', default: '(built-in)', description: 'Hover color for modal close button and header actions.' },
        { attr: 'data-theme-accent', type: 'color', default: '(built-in)', description: 'Light accent background for active tools and profile buttons.' },
        { attr: 'data-z-index', type: 'number', default: '2147483647', description: 'Stacking order of the widget.' },
        { attr: 'data-statement-coordinator-name', type: 'string', default: '', description: 'Accessibility coordinator name shown in the statement modal.' },
        { attr: 'data-statement-coordinator-email', type: 'string', default: '', description: 'Coordinator email in the accessibility statement.' },
        { attr: 'data-statement-updated', type: 'string', default: '', description: 'Last-updated date for the accessibility statement.' },
        { attr: 'data-violation-url', type: 'string', default: '', description: 'URL opened when visitors report an accessibility violation. Omit to hide the button.' },
        { attr: 'data-violation-target', type: 'string', default: '_blank', description: 'Target for the violation report link: _blank, _self, etc.' },
    ];

    // ── Public API ──

    var api = {
        CONFIG_OPTIONS: CONFIG_OPTIONS,

        init: function (config) {
            if (instance) {
                instance.destroy();
            }
            instance = new A11yWidget(config);
            return instance.init();
        },

        getInstance: function () {
            return instance;
        },

        destroy: function () {
            if (instance) {
                instance.destroy();
            }
        },

        /** Update language at runtime */
        setLang: function (lang) {
            if (instance && I18N[lang]) {
                instance.switchLang(lang);
            }
        },
    };

    // Auto-init from script tag data attributes
    function autoInit() {
        var script = document.currentScript || document.querySelector('script[src*="a11y-widget.js"]');
        if (!script || script.dataset.autoInit === 'false') return;

        var config = parseConfigFromScript(script);

        if (script.dataset.autoInit === 'true') {
            api.init(config);
        }
    }

    global.A11yWidget = api;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', autoInit);
    } else {
        autoInit();
    }

}(typeof window !== 'undefined' ? window : this));
