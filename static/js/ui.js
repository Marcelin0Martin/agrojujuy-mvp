/**
 * AgroJujuy UI & Usability Engine
 * Iconos SVG a color + Sidebar Responsive + Filtros y Accesibilidad.
 * Cumple 100% con OWASP CSP (script-src 'self').
 */
(function () {
    'use strict';

    // Paleta de colores amigables por icono (Modo claro + Modo oscuro en Sidebar)
    const ICON_THEMES = {
        'sprout':         { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'leaf':           { stroke: '#10B981', bg: '#D1FAE5', darkStroke: '#34D399' },
        'trees':          { stroke: '#047857', bg: '#A7F3D0', darkStroke: '#34D399' },
        'tractor':        { stroke: '#D97706', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'sun':            { stroke: '#EA580C', bg: '#FFEDD5', darkStroke: '#FB923C' },
        'mountain':       { stroke: '#92400E', bg: '#FDE68A', darkStroke: '#FCD34D' },
        'graduation-cap': { stroke: '#2563EB', bg: '#DBEAFE', darkStroke: '#60A5FA' },
        'award':          { stroke: '#7C3AED', bg: '#EDE9FE', darkStroke: '#A78BFA' },
        'shield-check':   { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'search':         { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'compass':        { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'map-pin':        { stroke: '#DC2626', bg: '#FEE2E2', darkStroke: '#F87171' },
        'microscope':     { stroke: '#7C3AED', bg: '#EDE9FE', darkStroke: '#A78BFA' },
        'clipboard-list': { stroke: '#D97706', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'inbox':          { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'megaphone':      { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'message-square': { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'messages-square':{ stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'bell':           { stroke: '#DC2626', bg: '#FEE2E2', darkStroke: '#F87171' },
        'user':           { stroke: '#0F766E', bg: '#CCFBF1', darkStroke: '#2DD4BF' },
        'user-check':     { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'key-round':      { stroke: '#D97706', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'lock':           { stroke: '#B45309', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'settings':       { stroke: '#475569', bg: '#F1F5F9', darkStroke: '#CBD5E1' },
        'log-out':        { stroke: '#DC2626', bg: '#FEE2E2', darkStroke: '#F87171' },
        'check-circle':   { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'clock':          { stroke: '#D97706', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'flag':           { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'alert-circle':   { stroke: '#DC2626', bg: '#FEE2E2', darkStroke: '#F87171' },
        'info':           { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'help-circle':    { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'phone':          { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'mail':           { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'edit-3':         { stroke: '#D97706', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'send':           { stroke: '#059669', bg: '#D1FAE5', darkStroke: '#34D399' },
        'building-2':     { stroke: '#0F766E', bg: '#CCFBF1', darkStroke: '#2DD4BF' },
        'sparkles':       { stroke: '#D97706', bg: '#FEF3C7', darkStroke: '#FBBF24' },
        'filter':         { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'layers':         { stroke: '#0F766E', bg: '#CCFBF1', darkStroke: '#2DD4BF' },
        'file-text':      { stroke: '#0284C7', bg: '#E0F2FE', darkStroke: '#38BDF8' },
        'arrow-left':     { stroke: 'currentColor', bg: 'transparent', darkStroke: 'currentColor' },
        'arrow-right':    { stroke: 'currentColor', bg: 'transparent', darkStroke: 'currentColor' },
        'x':              { stroke: 'currentColor', bg: 'transparent', darkStroke: 'currentColor' },
        'menu':           { stroke: 'currentColor', bg: 'transparent', darkStroke: 'currentColor' }
    };

    const LUCIDE_ICONS = {
        'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" fill="currentColor" fill-opacity="0.14"/><circle cx="12" cy="12" r="3"/>',
        'eye-off': '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
        'sprout': '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" fill="currentColor" fill-opacity="0.22"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" fill="currentColor" fill-opacity="0.22"/>',
        'search': '<circle cx="11" cy="11" r="8" fill="currentColor" fill-opacity="0.15"/><path d="m21 21-4.3-4.3"/>',
        'clipboard-list': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1" fill="currentColor" fill-opacity="0.2"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" fill="currentColor" fill-opacity="0.12"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
        'megaphone': '<path d="m3 11 18-5v12L3 14v-3z" fill="currentColor" fill-opacity="0.2"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
        'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="currentColor" fill-opacity="0.18"/>',
        'messages-square': '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2z" fill="currentColor" fill-opacity="0.18"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
        'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" fill="currentColor" fill-opacity="0.22"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
        'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4" fill="currentColor" fill-opacity="0.2"/>',
        'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4" fill="currentColor" fill-opacity="0.2"/><polyline points="16 11 18 13 22 9"/>',
        'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" fill="currentColor" fill-opacity="0.18"/><path d="m9 12 2 2 4-4"/>',
        'tractor': '<path d="m10 11 11 .9c.6 0 .9.5.8 1.1l-.8 5h-1" fill="currentColor" fill-opacity="0.18"/><path d="M16 18h-5"/><path d="M18 5a1 1 0 0 0-1 1v5.573"/><path d="M3 4h9l1 7.246" fill="currentColor" fill-opacity="0.15"/><path d="M4 11V4"/><path d="M7 15h.01"/><path d="M8 10.1V4"/><circle cx="18" cy="18" r="2" fill="currentColor" fill-opacity="0.25"/><circle cx="7" cy="15" r="5" fill="currentColor" fill-opacity="0.25"/>',
        'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" fill="currentColor" fill-opacity="0.22"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
        'key-round': '<path d="M2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4a6.5 6.5 0 1 0-4-4Z" fill="currentColor" fill-opacity="0.2"/><circle cx="16.5" cy="7.5" r=".5"/>',
        'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" fill="currentColor" fill-opacity="0.2"/><circle cx="12" cy="10" r="3"/>',
        'compass': '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.14"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fill-opacity="0.25"/>',
        'microscope': '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" fill="currentColor" fill-opacity="0.22"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
        'inbox': '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" fill="currentColor" fill-opacity="0.16"/>',
        'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" fill="currentColor" fill-opacity="0.16"/><circle cx="12" cy="12" r="3"/>',
        'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
        'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" fill="currentColor" fill-opacity="0.18"/><polyline points="22 4 12 14.01 9 11.01"/>',
        'clock': '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.18"/><polyline points="12 6 12 12 16 14"/>',
        'flag': '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" fill="currentColor" fill-opacity="0.22"/><line x1="4" x2="4" y1="22" y2="15"/>',
        'alert-circle': '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.18"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
        'info': '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.18"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
        'help-circle': '<circle cx="12" cy="12" r="10" fill="currentColor" fill-opacity="0.18"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor" fill-opacity="0.2"/>',
        'mail': '<rect width="20" height="16" x="2" y="4" rx="2" fill="currentColor" fill-opacity="0.16"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
        'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2" fill="currentColor" fill-opacity="0.2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
        'edit-3': '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" fill="currentColor" fill-opacity="0.2"/>',
        'send': '<path d="m22 2-7 20-4-9-9-4Z" fill="currentColor" fill-opacity="0.2"/><path d="M22 2 11 13"/>',
        'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
        'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        'mountain': '<path d="m8 3 4 8 5-5 5 15H2L8 3z" fill="currentColor" fill-opacity="0.22"/>',
        'sun': '<circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity="0.28"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
        'trees': '<path d="M10 10v.2A3 3 0 0 1 8.9 16v0H5v0h0a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" fill="currentColor" fill-opacity="0.24"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',
        'leaf': '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" fill="currentColor" fill-opacity="0.22"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
        'building-2': '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" fill="currentColor" fill-opacity="0.16"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
        'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" fill="currentColor" fill-opacity="0.25"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
        'filter': '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" fill="currentColor" fill-opacity="0.2"/>',
        'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
        'layers': '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" fill="currentColor" fill-opacity="0.22"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
        'award': '<circle cx="12" cy="8" r="6" fill="currentColor" fill-opacity="0.22"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
        'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" fill="currentColor" fill-opacity="0.16"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>'
    };

    function renderLucideIcons() {
        const elements = document.querySelectorAll('[data-lucide]');
        elements.forEach(function (el) {
            const name = el.getAttribute('data-lucide');
            const paths = LUCIDE_ICONS[name];
            if (!paths) return;

            const size = parseInt(el.getAttribute('data-size') || '18', 10);
            const theme = ICON_THEMES[name] || { stroke: 'currentColor', bg: 'transparent', darkStroke: 'currentColor' };
            const insideSidebar = el.closest('.app-sidebar');
            const insideDarkBtn = el.closest('.btn-primary, .btn-secondary, .btn-tertiary, .mobile-topbar, footer, .badge-success, .badge-warning, .badge-danger');

            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            svg.setAttribute('width', String(size));
            svg.setAttribute('height', String(size));
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke-width', '2.1');
            svg.setAttribute('stroke-linecap', 'round');
            svg.setAttribute('stroke-linejoin', 'round');
            svg.setAttribute('aria-hidden', 'true');
            svg.setAttribute('class', ('lucide-icon ' + (el.className || '')).trim());

            if (insideSidebar) {
                const insideLogoBox = el.closest('.sidebar-logo-box');
                const strokeColor = insideLogoBox ? theme.stroke : (theme.darkStroke || '#34D399');
                svg.setAttribute('stroke', strokeColor);
                svg.style.color = strokeColor;
            } else if (insideDarkBtn) {
                svg.setAttribute('stroke', 'currentColor');
            } else {
                svg.setAttribute('stroke', theme.stroke);
                if (theme.bg !== 'transparent') {
                    svg.style.color = theme.stroke;
                    svg.style.backgroundColor = theme.bg;
                    svg.style.padding = '3px';
                    svg.style.borderRadius = '7px';
                    svg.style.boxSizing = 'content-box';
                }
            }

            svg.innerHTML = paths;
            el.replaceWith(svg);
        });
    }

    function initSearchFilters() {
        const buscadorForm = document.getElementById('buscador-form');
        if (!buscadorForm) return;

        const selects = buscadorForm.querySelectorAll('select');
        selects.forEach(function (sel) {
            sel.addEventListener('change', function () {
                const regionSel = document.getElementById('id_region');
                const espSel = document.getElementById('id_especialidad');
                const mostrarInput = document.getElementById('id_mostrar_hidden');

                if (mostrarInput && regionSel && espSel) {
                    if (!regionSel.value && !espSel.value) {
                        mostrarInput.value = 'todos';
                    } else {
                        mostrarInput.value = '';
                    }
                }
                buscadorForm.submit();
            });
        });
    }

    function initFormLoadingStates() {
        const forms = document.querySelectorAll('form[data-loading-text]');
        forms.forEach(function (form) {
            form.addEventListener('submit', function () {
                const btn = form.querySelector('button[type="submit"]');
                if (btn && !btn.disabled) {
                    const loadingText = form.getAttribute('data-loading-text') || 'Procesando...';
                    btn.disabled = true;
                    btn.classList.add('btn-loading');
                    btn.innerHTML = '<span class="spinner-inline" aria-hidden="true"></span> ' + loadingText;
                }
            });
        });
    }

    function initConfirmActions() {
        const confirmForms = document.querySelectorAll('form[data-confirm]');
        confirmForms.forEach(function (form) {
            form.addEventListener('submit', function (e) {
                const msg = form.getAttribute('data-confirm');
                if (msg && !window.confirm(msg)) {
                    e.preventDefault();
                }
            });
        });
    }

    function initSidebarDrawer() {
        const toggleBtn = document.getElementById('sidebar-mobile-toggle');
        const closeBtn = document.getElementById('sidebar-close-btn');
        const sidebar = document.getElementById('app-sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        if (!sidebar) return;

        function openSidebar() {
            sidebar.classList.add('sidebar-open');
            if (overlay) overlay.classList.add('overlay-visible');
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
        }

        function closeSidebar() {
            sidebar.classList.remove('sidebar-open');
            if (overlay) overlay.classList.remove('overlay-visible');
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        }

        if (toggleBtn) {
            toggleBtn.addEventListener('click', function () {
                if (sidebar.classList.contains('sidebar-open')) {
                    closeSidebar();
                } else {
                    openSidebar();
                }
            });
        }
        if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
        if (overlay) overlay.addEventListener('click', closeSidebar);
    }

    function initNosotrosCarousel() {
        const carousels = document.querySelectorAll('.carousel-pillars');
        if (!carousels || carousels.length === 0) return;

        carousels.forEach(function (carousel) {
            const slides = carousel.querySelectorAll('.carousel-slide');
            const prevBtn = carousel.querySelector('[data-carousel-prev], #carousel-prev');
            const nextBtn = carousel.querySelector('[data-carousel-next], #carousel-next');
            const playPauseBtn = carousel.querySelector('[data-carousel-play-pause], #carousel-play-pause');
            const counterEl = carousel.querySelector('.carousel-counter, #carousel-counter');
            const dots = carousel.querySelectorAll('.carousel-dot');
            if (slides.length === 0) return;

            let currentIndex = 0;
            let isPlaying = true;
            let timer = null;

            function goToSlide(index) {
                if (index < 0) {
                    index = slides.length - 1;
                } else if (index >= slides.length) {
                    index = 0;
                }
                currentIndex = index;

                slides.forEach(function (s, idx) {
                    const isActive = (idx === currentIndex);
                    if (isActive) {
                        s.classList.add('active');
                        s.setAttribute('aria-hidden', 'false');
                    } else {
                        s.classList.remove('active');
                        s.setAttribute('aria-hidden', 'true');
                    }
                });

                dots.forEach(function (d, idx) {
                    const isActive = (idx === currentIndex);
                    d.classList.toggle('active', isActive);
                    d.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });

                if (counterEl) {
                    counterEl.textContent = (currentIndex + 1) + ' / ' + slides.length;
                }
            }

            function nextSlide() {
                goToSlide(currentIndex + 1);
            }

            function prevSlide() {
                goToSlide(currentIndex - 1);
            }

            function startAutoplay() {
                if (timer) clearInterval(timer);
                timer = setInterval(nextSlide, 6000);
                isPlaying = true;
                if (playPauseBtn) {
                    playPauseBtn.setAttribute('aria-label', 'Pausar rotación automática');
                    playPauseBtn.title = 'Pausar rotación automática';
                }
            }

            function stopAutoplay() {
                if (timer) clearInterval(timer);
                timer = null;
                isPlaying = false;
                if (playPauseBtn) {
                    playPauseBtn.setAttribute('aria-label', 'Reanudar rotación automática');
                    playPauseBtn.title = 'Reanudar rotación automática';
                }
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', function () {
                    nextSlide();
                    stopAutoplay();
                });
            }
            if (prevBtn) {
                prevBtn.addEventListener('click', function () {
                    prevSlide();
                    stopAutoplay();
                });
            }

            dots.forEach(function (dot, idx) {
                dot.addEventListener('click', function () {
                    goToSlide(idx);
                    stopAutoplay();
                });
            });

            if (playPauseBtn) {
                playPauseBtn.addEventListener('click', function () {
                    if (isPlaying) {
                        stopAutoplay();
                    } else {
                        startAutoplay();
                    }
                });
            }

            // Pausar en hover para accesibilidad y usabilidad (Heurística Nielsen #7)
            carousel.addEventListener('mouseenter', stopAutoplay);
            carousel.addEventListener('mouseleave', function () {
                if (isPlaying) startAutoplay();
            });

            // Accesibilidad teclado
            carousel.addEventListener('keydown', function (e) {
                if (e.key === 'ArrowRight') {
                    nextSlide();
                    stopAutoplay();
                } else if (e.key === 'ArrowLeft') {
                    prevSlide();
                    stopAutoplay();
                }
            });

            // Soporte swipe táctil en pantallas móviles
            let touchStartX = 0;
            carousel.addEventListener('touchstart', function (e) {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            carousel.addEventListener('touchend', function (e) {
                const touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;
                if (Math.abs(diff) > 45) {
                    if (diff > 0) nextSlide();
                    else prevSlide();
                    stopAutoplay();
                }
            }, { passive: true });

            // Inicializar exactamente en diapositiva 0
            goToSlide(0);
            startAutoplay();
        });
    }

    function initLoginTabs() {
        const tabProf = document.getElementById('tab-profesional');
        const tabProd = document.getElementById('tab-productor');
        const labelId = document.getElementById('label_identificador');
        const inputId = document.getElementById('id_username');
        const helpId = document.getElementById('help_identificador');
        const tipoAccesoInput = document.getElementById('id_tipo_acceso');

        if (!tabProf || !tabProd || !labelId || !inputId || !helpId) return;

        function activarModoProfesional() {
            tabProf.setAttribute('aria-selected', 'true');
            tabProf.className = 'btn btn-primary btn-sm';
            tabProd.setAttribute('aria-selected', 'false');
            tabProd.className = 'btn btn-outline btn-sm';
            tabProd.style.borderColor = 'transparent';
            if (tipoAccesoInput) tipoAccesoInput.value = 'profesional';

            labelId.textContent = 'Número de Matrícula Provincial (CIAPAJ):';
            inputId.placeholder = 'Ej: MP-1001/J';
            helpId.textContent = 'Ingresa tu Número de Matrícula Provincial habilitada por CIAPAJ.';
            inputId.focus();
        }

        function activarModoProductor() {
            tabProd.setAttribute('aria-selected', 'true');
            tabProd.className = 'btn btn-primary btn-sm';
            tabProf.setAttribute('aria-selected', 'false');
            tabProf.className = 'btn btn-outline btn-sm';
            tabProf.style.borderColor = 'transparent';
            if (tipoAccesoInput) tipoAccesoInput.value = 'productor';

            labelId.textContent = 'Usuario o Correo Electrónico (Productor):';
            inputId.placeholder = 'Ej: productor_001 o correo@ejemplo.com';
            helpId.textContent = 'Ingresa tu nombre de usuario o correo electrónico de productor registrado.';
            inputId.focus();
        }

        tabProf.addEventListener('click', activarModoProfesional);
        tabProd.addEventListener('click', activarModoProductor);
    }

    function initMapaJujuy() {
        const dataScript = document.getElementById('datos-regiones-jujuy');
        const svgMap = document.getElementById('mapa-jujuy-svg');
        if (!dataScript || !svgMap) return;

        let datosRegiones = {};
        try {
            datosRegiones = JSON.parse(dataScript.textContent);
        } catch (e) {
            return;
        }

        const paths = svgMap.querySelectorAll('path[data-region]');
        const buttons = document.querySelectorAll('[data-region-btn]');
        const tituloEl = document.getElementById('detalle-region-titulo');
        const descEl = document.getElementById('detalle-region-desc');
        const kpiProdEl = document.getElementById('kpi-productores');
        const kpiProfEl = document.getElementById('kpi-profesionales');
        const kpiTicketsEl = document.getElementById('kpi-tickets');
        const rubrosEl = document.getElementById('detalle-region-rubros');
        const btnBuscarEl = document.getElementById('btn-buscar-en-region');

        function seleccionarRegion(regionNombre) {
            const info = datosRegiones[regionNombre];
            if (!info) return;

            paths.forEach(function (p) {
                const esActiva = p.getAttribute('data-region') === regionNombre;
                p.style.opacity = esActiva ? '1' : '0.62';
                p.style.strokeWidth = esActiva ? '4.5' : '2.5';
                p.style.stroke = esActiva ? '#FDE68A' : '#FFFFFF';
            });

            buttons.forEach(function (b) {
                if (b.getAttribute('data-region-btn') === regionNombre) {
                    b.classList.add('filter-pill-active');
                } else {
                    b.classList.remove('filter-pill-active');
                }
            });

            if (tituloEl) tituloEl.textContent = 'Región ' + info.nombre;
            if (descEl) descEl.textContent = info.descripcion;
            if (kpiProdEl) kpiProdEl.textContent = info.productores;
            if (kpiProfEl) kpiProfEl.textContent = info.profesionales;
            if (kpiTicketsEl) kpiTicketsEl.textContent = info.tickets_totales;

            if (rubrosEl) {
                rubrosEl.innerHTML = '';
                if (info.top_rubros && info.top_rubros.length > 0) {
                    info.top_rubros.forEach(function (rubro) {
                        const span = document.createElement('span');
                        span.className = 'badge badge-soft';
                        span.textContent = rubro;
                        rubrosEl.appendChild(span);
                    });
                } else {
                    const span = document.createElement('span');
                    span.className = 'badge badge-soft';
                    span.textContent = 'Diversos cultivos regionales';
                    rubrosEl.appendChild(span);
                }
            }

            if (btnBuscarEl) {
                const hrefActual = btnBuscarEl.getAttribute('href') || '';
                const baseUrl = hrefActual.split('?')[0];
                if (baseUrl) {
                    btnBuscarEl.setAttribute('href', baseUrl + '?region=' + encodeURIComponent(regionNombre));
                }
                btnBuscarEl.textContent = 'Ver Ingenieros en ' + regionNombre;
            }
        }

        paths.forEach(function (p) {
            p.addEventListener('click', function () {
                seleccionarRegion(p.getAttribute('data-region'));
            });
        });

        buttons.forEach(function (b) {
            b.addEventListener('click', function () {
                seleccionarRegion(b.getAttribute('data-region-btn'));
            });
        });

        seleccionarRegion('Puna');
    }

    function initGraficoRegionesAdmin() {
        const dataEl = document.getElementById('metricas-regiones-admin');
        const svg = document.getElementById('grafico-regiones-admin');
        if (!dataEl || !svg) return;

        let metricas = [];
        try {
            metricas = JSON.parse(dataEl.textContent);
        } catch (e) {
            return;
        }
        if (!Array.isArray(metricas) || metricas.length === 0) return;

        const svgNS = 'http://www.w3.org/2000/svg';
        while (svg.firstChild) {
            svg.removeChild(svg.firstChild);
        }

        const width = 720;
        const height = 300;
        const padTop = 28;
        const padBottom = 46;
        const padLeft = 48;
        const padRight = 24;
        const plotW = width - padLeft - padRight;
        const plotH = height - padTop - padBottom;
        const baseY = padTop + plotH;

        let maxVal = 0;
        metricas.forEach(function (item) {
            const p = Number(item.productores) || 0;
            const pr = Number(item.profesionales) || 0;
            if (p > maxVal) maxVal = p;
            if (pr > maxVal) maxVal = pr;
        });
        const yMax = maxVal > 0 ? maxVal : 5;
        const ticks = 5;

        function createSvgEl(tag, attrs) {
            const el = document.createElementNS(svgNS, tag);
            Object.keys(attrs).forEach(function (k) {
                el.setAttribute(k, String(attrs[k]));
            });
            return el;
        }

        // Líneas horizontales y etiquetas del eje Y
        for (let t = 0; t <= ticks; t++) {
            const ratio = t / ticks;
            const yPos = baseY - ratio * plotH;
            const valLabel = Math.round((yMax * ratio * 10)) / 10;

            svg.appendChild(createSvgEl('line', {
                x1: padLeft,
                y1: yPos,
                x2: width - padRight,
                y2: yPos,
                stroke: t === 0 ? '#94A39B' : '#E2E8F0',
                'stroke-width': t === 0 ? '1.5' : '1',
                'stroke-dasharray': t === 0 ? 'none' : '4 4'
            }));

            const yText = createSvgEl('text', {
                x: padLeft - 10,
                y: yPos + 4,
                'text-anchor': 'end',
                'font-size': '11',
                'font-weight': '600',
                fill: '#64748B'
            });
            yText.textContent = String(valLabel);
            svg.appendChild(yText);
        }

        // Barras por región
        const groupW = plotW / metricas.length;
        const barW = Math.min(34, Math.max(16, groupW * 0.24));
        const barGap = 8;

        metricas.forEach(function (item, idx) {
            const productores = Number(item.productores) || 0;
            const profesionales = Number(item.profesionales) || 0;
            const regionLabel = item.region || ('Región ' + (idx + 1));

            const centerX = padLeft + groupW * idx + groupW / 2;
            const xProd = centerX - barGap / 2 - barW;
            const xProf = centerX + barGap / 2;

            const hProd = (productores / yMax) * plotH;
            const hProf = (profesionales / yMax) * plotH;

            const yProd = baseY - hProd;
            const yProf = baseY - hProf;

            // Barra Productores
            svg.appendChild(createSvgEl('rect', {
                x: xProd,
                y: yProd,
                width: barW,
                height: hProd,
                rx: '5',
                fill: '#D97706'
            }));

            const lblProd = createSvgEl('text', {
                x: xProd + barW / 2,
                y: yProd - 6,
                'text-anchor': 'middle',
                'font-size': '11.5',
                'font-weight': '700',
                fill: '#92400E'
            });
            lblProd.textContent = String(productores);
            svg.appendChild(lblProd);

            // Barra Profesionales Habilitados
            svg.appendChild(createSvgEl('rect', {
                x: xProf,
                y: yProf,
                width: barW,
                height: hProf,
                rx: '5',
                fill: '#059669'
            }));

            const lblProf = createSvgEl('text', {
                x: xProf + barW / 2,
                y: yProf - 6,
                'text-anchor': 'middle',
                'font-size': '11.5',
                'font-weight': '700',
                fill: '#065F46'
            });
            lblProf.textContent = String(profesionales);
            svg.appendChild(lblProf);

            // Etiqueta de Región en eje X
            const xText = createSvgEl('text', {
                x: centerX,
                y: baseY + 22,
                'text-anchor': 'middle',
                'font-size': '12.5',
                'font-weight': '700',
                fill: '#173F32'
            });
            xText.textContent = regionLabel;
            svg.appendChild(xText);
        });
    }

function initPasswordToggles() {
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        if (!passwordInputs.length) return;

        function createEyeSvg(iconName) {
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
            svg.setAttribute('width', '18');
            svg.setAttribute('height', '18');
            svg.setAttribute('viewBox', '0 0 24 24');
            svg.setAttribute('fill', 'none');
            svg.setAttribute('stroke', 'currentColor');
            svg.setAttribute('stroke-width', '2.1');
            svg.setAttribute('stroke-linecap', 'round');
            svg.setAttribute('stroke-linejoin', 'round');
            svg.setAttribute('aria-hidden', 'true');
            svg.innerHTML = LUCIDE_ICONS[iconName] || '';
            return svg;
        }

        passwordInputs.forEach(function (input) {
            if (input.dataset.passwordToggleInit === 'true') return;
            input.dataset.passwordToggleInit = 'true';

            const wrapper = document.createElement('div');
            wrapper.style.position = 'relative';
            wrapper.style.display = 'flex';
            wrapper.style.alignItems = 'center';
            wrapper.style.width = '100%';

            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(input);

            input.style.paddingRight = '2.65rem';

            const toggleBtn = document.createElement('button');
            toggleBtn.type = 'button';
            toggleBtn.setAttribute('aria-label', 'Mostrar contraseña');
            toggleBtn.setAttribute('aria-pressed', 'false');
            toggleBtn.title = 'Mostrar contraseña';
            toggleBtn.style.position = 'absolute';
            toggleBtn.style.right = '0.6rem';
            toggleBtn.style.top = '50%';
            toggleBtn.style.transform = 'translateY(-50%)';
            toggleBtn.style.background = 'transparent';
            toggleBtn.style.border = 'none';
            toggleBtn.style.padding = '0.3rem';
            toggleBtn.style.cursor = 'pointer';
            toggleBtn.style.display = 'inline-flex';
            toggleBtn.style.alignItems = 'center';
            toggleBtn.style.justifyContent = 'center';
            toggleBtn.style.color = '#475569';
            toggleBtn.style.borderRadius = '6px';

            toggleBtn.appendChild(createEyeSvg('eye'));

            toggleBtn.addEventListener('click', function () {
                const isHidden = input.type === 'password';
                input.type = isHidden ? 'text' : 'password';

                toggleBtn.setAttribute('aria-label', isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña');
                toggleBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
                toggleBtn.title = isHidden ? 'Ocultar contraseña' : 'Mostrar contraseña';
                toggleBtn.style.color = isHidden ? '#173F32' : '#475569';

                while (toggleBtn.firstChild) {
                    toggleBtn.removeChild(toggleBtn.firstChild);
                }
                toggleBtn.appendChild(createEyeSvg(isHidden ? 'eye-off' : 'eye'));
            });

            wrapper.appendChild(toggleBtn);
        });
    }

    function initGraficoEvolucionMensual() {
        const dataEl = document.getElementById('evolucion-mensual-admin');
        const svgProd = document.getElementById('grafico-evolucion-productores');
        const svgProf = document.getElementById('grafico-evolucion-profesionales');
        if (!dataEl || (!svgProd && !svgProf)) return;

        let datos = [];
        try {
            datos = JSON.parse(dataEl.textContent);
        } catch (e) {
            return;
        }
        if (!Array.isArray(datos) || datos.length === 0) return;

        const svgNS = 'http://www.w3.org/2000/svg';

        function createSvgEl(tag, attrs) {
            const el = document.createElementNS(svgNS, tag);
            Object.keys(attrs).forEach(function (k) {
                el.setAttribute(k, String(attrs[k]));
            });
            return el;
        }

        function dibujarSerieEnSvg(svg, serieKey, strokeColor, labelColor) {
            if (!svg) return;

            while (svg.firstChild) {
                svg.removeChild(svg.firstChild);
            }

            const width = 540;
            const height = 260;
            const padTop = 28;
            const padBottom = 46;
            const padLeft = 48;
            const padRight = 34;
            const plotW = width - padLeft - padRight;
            const plotH = height - padTop - padBottom;
            const baseY = padTop + plotH;

            let maxVal = 0;
            const valores = datos.map(function (d) {
                const v = Math.round(Number(d[serieKey]) || 0);
                if (v > maxVal) maxVal = v;
                return v;
            });

            const ticks = 5;
            const rawMax = maxVal > 0 ? Math.ceil(maxVal) : ticks;
            const yMax = Math.ceil(rawMax / ticks) * ticks;

            // Líneas horizontales y etiquetas del eje Y en valores enteros
            for (let t = 0; t <= ticks; t++) {
                const ratio = t / ticks;
                const yPos = baseY - ratio * plotH;
                const valLabel = Math.round(yMax * ratio);

                svg.appendChild(createSvgEl('line', {
                    x1: padLeft,
                    y1: yPos,
                    x2: width - padRight,
                    y2: yPos,
                    stroke: t === 0 ? '#94A39B' : '#E2E8F0',
                    'stroke-width': t === 0 ? '1.5' : '1',
                    'stroke-dasharray': t === 0 ? 'none' : '4 4'
                }));

                const yText = createSvgEl('text', {
                    x: padLeft - 10,
                    y: yPos + 4.5,
                    'text-anchor': 'end',
                    'font-size': '12.5',
                    'font-weight': '700',
                    fill: '#64748B'
                });
                yText.textContent = String(valLabel);
                svg.appendChild(yText);
            }

            const count = datos.length;
            const stepX = count > 1 ? plotW / (count - 1) : 0;

            const coords = datos.map(function (d, idx) {
                const val = valores[idx];
                const xPos = count > 1 ? padLeft + stepX * idx : padLeft + plotW / 2;
                const yPos = baseY - (val / yMax) * plotH;

                svg.appendChild(createSvgEl('line', {
                    x1: xPos,
                    y1: padTop,
                    x2: xPos,
                    y2: baseY,
                    stroke: '#F1F5F9',
                    'stroke-width': '1'
                }));

                const xText = createSvgEl('text', {
                    x: xPos,
                    y: baseY + 24,
                    'text-anchor': 'middle',
                    'font-size': '12.5',
                    'font-weight': '700',
                    fill: '#173F32'
                });
                xText.textContent = d.mes || ('Mes ' + (idx + 1));
                svg.appendChild(xText);

                return { x: xPos, y: yPos, val: val };
            });

            if (coords.length > 1) {
                const pointsAttr = coords.map(function (pt) {
                    return pt.x.toFixed(1) + ',' + pt.y.toFixed(1);
                }).join(' ');

                svg.appendChild(createSvgEl('polyline', {
                    fill: 'none',
                    points: pointsAttr,
                    stroke: strokeColor,
                    'stroke-width': '2.8',
                    'stroke-linejoin': 'round',
                    'stroke-linecap': 'round'
                }));
            }

            coords.forEach(function (pt, idx) {
                svg.appendChild(createSvgEl('circle', {
                    cx: pt.x,
                    cy: pt.y,
                    r: '5',
                    fill: strokeColor,
                    stroke: '#FFFFFF',
                    'stroke-width': '1.8'
                }));

                const esUltimo = idx === coords.length - 1;
                const labelX = esUltimo ? Math.min(width - 6, pt.x + 8) : pt.x + 8;
                const labelY = Math.max(padTop + 10, Math.min(baseY - 4, pt.y + 4.5));

                const valText = createSvgEl('text', {
                    x: esUltimo ? pt.x - 8 : labelX,
                    y: labelY,
                    'text-anchor': esUltimo ? 'end' : 'start',
                    'font-size': '12.5',
                    'font-weight': '800',
                    fill: labelColor
                });
                valText.textContent = String(pt.val);
                svg.appendChild(valText);
            });
        }

        dibujarSerieEnSvg(svgProd, 'productores', '#D97706', '#92400E');
        dibujarSerieEnSvg(svgProf, 'profesionales', '#059669', '#065F46');
    }

    function initGraficoRegionesAdmin() {
        const dataEl = document.getElementById('metricas-regiones-admin');
        const svg = document.getElementById('grafico-regiones-admin');
        if (!dataEl || !svg) return;

        let metricas = [];
        try {
            metricas = JSON.parse(dataEl.textContent);
        } catch (e) {
            return;
        }
        if (!Array.isArray(metricas) || metricas.length === 0) return;

        const svgNS = 'http://www.w3.org/2000/svg';
        while (svg.firstChild) {
            svg.removeChild(svg.firstChild);
        }

        const width = 720;
        const height = 310;
        const padTop = 36;
        const padBottom = 48;
        const padLeft = 52;
        const padRight = 24;
        const plotW = width - padLeft - padRight;
        const plotH = height - padTop - padBottom;
        const baseY = padTop + plotH;

        let maxVal = 0;
        metricas.forEach(function (item) {
            const p = Math.round(Number(item.productores) || 0);
            const pr = Math.round(Number(item.profesionales) || 0);
            if (p > maxVal) maxVal = p;
            if (pr > maxVal) maxVal = pr;
        });
        const ticks = 5;
        const rawMax = maxVal > 0 ? Math.ceil(maxVal) : ticks;
        const yMax = Math.ceil(rawMax / ticks) * ticks;

        function createSvgEl(tag, attrs) {
            const el = document.createElementNS(svgNS, tag);
            Object.keys(attrs).forEach(function (k) {
                el.setAttribute(k, String(attrs[k]));
            });
            return el;
        }

        function crearTextoLegible(attrs, texto) {
            const el = createSvgEl('text', Object.assign({
                'paint-order': 'stroke',
                stroke: '#FFFFFF',
                'stroke-width': '3.5',
                'stroke-linejoin': 'round'
            }, attrs));
            el.textContent = String(texto);
            return el;
        }

        for (let t = 0; t <= ticks; t++) {
            const ratio = t / ticks;
            const yPos = baseY - ratio * plotH;
            const valLabel = Math.round(yMax * ratio);

            svg.appendChild(createSvgEl('line', {
                x1: padLeft,
                y1: yPos,
                x2: width - padRight,
                y2: yPos,
                stroke: t === 0 ? '#94A39B' : '#E2E8F0',
                'stroke-width': t === 0 ? '1.5' : '1',
                'stroke-dasharray': t === 0 ? 'none' : '4 4'
            }));

            svg.appendChild(crearTextoLegible({
                x: padLeft - 10,
                y: yPos + 4.5,
                'text-anchor': 'end',
                'font-size': '12.5',
                'font-weight': '800',
                fill: '#475569'
            }, valLabel));
        }

        const groupW = plotW / metricas.length;
        const barW = Math.min(36, Math.max(18, groupW * 0.25));
        const barGap = 8;

        metricas.forEach(function (item, idx) {
            const productores = Math.round(Number(item.productores) || 0);
            const profesionales = Math.round(Number(item.profesionales) || 0);
            const regionLabel = item.region || ('Región ' + (idx + 1));

            const centerX = padLeft + groupW * idx + groupW / 2;
            const xProd = centerX - barGap / 2 - barW;
            const xProf = centerX + barGap / 2;

            const hProd = (productores / yMax) * plotH;
            const hProf = (profesionales / yMax) * plotH;

            const yProd = baseY - hProd;
            const yProf = baseY - hProf;

            svg.appendChild(createSvgEl('rect', {
                x: xProd,
                y: yProd,
                width: barW,
                height: hProd,
                rx: '5',
                fill: '#D97706'
            }));

            svg.appendChild(crearTextoLegible({
                x: xProd + barW / 2,
                y: Math.max(padTop - 8, yProd - 7),
                'text-anchor': 'middle',
                'font-size': '13',
                'font-weight': '800',
                fill: '#78350F'
            }, productores));

            svg.appendChild(createSvgEl('rect', {
                x: xProf,
                y: yProf,
                width: barW,
                height: hProf,
                rx: '5',
                fill: '#059669'
            }));

            svg.appendChild(crearTextoLegible({
                x: xProf + barW / 2,
                y: Math.max(padTop - 8, yProf - 7),
                'text-anchor': 'middle',
                'font-size': '13',
                'font-weight': '800',
                fill: '#064E3B'
            }, profesionales));

            svg.appendChild(crearTextoLegible({
                x: centerX,
                y: baseY + 24,
                'text-anchor': 'middle',
                'font-size': '13',
                'font-weight': '800',
                fill: '#173F32'
            }, regionLabel));
        });
    }

    function initGraficoEvolucionMensual() {
        const dataEl = document.getElementById('evolucion-mensual-admin');
        const svgProd = document.getElementById('grafico-evolucion-productores');
        const svgProf = document.getElementById('grafico-evolucion-profesionales');
        if (!dataEl || (!svgProd && !svgProf)) return;

        let datos = [];
        try {
            datos = JSON.parse(dataEl.textContent);
        } catch (e) {
            return;
        }
        if (!Array.isArray(datos) || datos.length === 0) return;

        const svgNS = 'http://www.w3.org/2000/svg';

        function createSvgEl(tag, attrs) {
            const el = document.createElementNS(svgNS, tag);
            Object.keys(attrs).forEach(function (k) {
                el.setAttribute(k, String(attrs[k]));
            });
            return el;
        }

        function crearTextoLegible(attrs, texto) {
            const el = createSvgEl('text', Object.assign({
                'paint-order': 'stroke',
                stroke: '#FFFFFF',
                'stroke-width': '3.5',
                'stroke-linejoin': 'round'
            }, attrs));
            el.textContent = String(texto);
            return el;
        }

        function dibujarSerieEnSvg(svg, serieKey, strokeColor, labelColor) {
            if (!svg) return;

            while (svg.firstChild) {
                svg.removeChild(svg.firstChild);
            }

            const width = 540;
            const height = 270;
            const padTop = 34;
            const padBottom = 48;
            const padLeft = 50;
            const padRight = 34;
            const plotW = width - padLeft - padRight;
            const plotH = height - padTop - padBottom;
            const baseY = padTop + plotH;

            let maxVal = 0;
            const valores = datos.map(function (d) {
                const v = Math.round(Number(d[serieKey]) || 0);
                if (v > maxVal) maxVal = v;
                return v;
            });

            const ticks = 5;
            const rawMax = maxVal > 0 ? Math.ceil(maxVal) : ticks;
            const yMax = Math.ceil(rawMax / ticks) * ticks;

            for (let t = 0; t <= ticks; t++) {
                const ratio = t / ticks;
                const yPos = baseY - ratio * plotH;
                const valLabel = Math.round(yMax * ratio);

                svg.appendChild(createSvgEl('line', {
                    x1: padLeft,
                    y1: yPos,
                    x2: width - padRight,
                    y2: yPos,
                    stroke: t === 0 ? '#94A39B' : '#E2E8F0',
                    'stroke-width': t === 0 ? '1.5' : '1',
                    'stroke-dasharray': t === 0 ? 'none' : '4 4'
                }));

                svg.appendChild(crearTextoLegible({
                    x: padLeft - 10,
                    y: yPos + 4.5,
                    'text-anchor': 'end',
                    'font-size': '12.5',
                    'font-weight': '800',
                    fill: '#475569'
                }, valLabel));
            }

            const count = datos.length;
            const stepX = count > 1 ? plotW / (count - 1) : 0;

            const coords = datos.map(function (d, idx) {
                const val = valores[idx];
                const xPos = count > 1 ? padLeft + stepX * idx : padLeft + plotW / 2;
                const yPos = baseY - (val / yMax) * plotH;

                svg.appendChild(createSvgEl('line', {
                    x1: xPos,
                    y1: padTop,
                    x2: xPos,
                    y2: baseY,
                    stroke: '#F1F5F9',
                    'stroke-width': '1'
                }));

                svg.appendChild(crearTextoLegible({
                    x: xPos,
                    y: baseY + 24,
                    'text-anchor': 'middle',
                    'font-size': '12.5',
                    'font-weight': '800',
                    fill: '#173F32'
                }, d.mes || ('Mes ' + (idx + 1))));

                return { x: xPos, y: yPos, val: val };
            });

            if (coords.length > 1) {
                const pointsAttr = coords.map(function (pt) {
                    return pt.x.toFixed(1) + ',' + pt.y.toFixed(1);
                }).join(' ');

                svg.appendChild(createSvgEl('polyline', {
                    fill: 'none',
                    points: pointsAttr,
                    stroke: strokeColor,
                    'stroke-width': '2.8',
                    'stroke-linejoin': 'round',
                    'stroke-linecap': 'round'
                }));
            }

            coords.forEach(function (pt, idx) {
                svg.appendChild(createSvgEl('circle', {
                    cx: pt.x,
                    cy: pt.y,
                    r: '5',
                    fill: strokeColor,
                    stroke: '#FFFFFF',
                    'stroke-width': '1.8'
                }));

                const esUltimo = idx === coords.length - 1;
                const labelY = Math.max(padTop + 10, Math.min(baseY - 4, pt.y + 4.5));

                svg.appendChild(crearTextoLegible({
                    x: esUltimo ? pt.x - 9 : pt.x + 9,
                    y: labelY,
                    'text-anchor': esUltimo ? 'end' : 'start',
                    'font-size': '13',
                    'font-weight': '800',
                    fill: labelColor
                }, pt.val));
            });
        }

        dibujarSerieEnSvg(svgProd, 'productores', '#D97706', '#78350F');
        dibujarSerieEnSvg(svgProf, 'profesionales', '#059669', '#064E3B');
    }

    function initGraficosAltasBajasDiarias() {
        const dataEl = document.getElementById('altas-bajas-diarias-admin');
        const mesInput = document.getElementById('filtro-mes-altas-bajas');
        const svgProf = document.getElementById('grafico-diario-profesionales');
        const svgProd = document.getElementById('grafico-diario-productores');
        if (!dataEl || !mesInput || (!svgProf && !svgProd)) return;

        let payload = {};
        try {
            payload = JSON.parse(dataEl.textContent) || {};
        } catch (e) {
            return;
        }

        const svgNS = 'http://www.w3.org/2000/svg';

        function createSvgEl(tag, attrs) {
            const el = document.createElementNS(svgNS, tag);
            Object.keys(attrs).forEach(function (k) {
                el.setAttribute(k, String(attrs[k]));
            });
            return el;
        }

        function crearTextoLegible(attrs, texto) {
            const el = createSvgEl('text', Object.assign({
                'paint-order': 'stroke',
                stroke: '#FFFFFF',
                'stroke-width': '3',
                'stroke-linejoin': 'round'
            }, attrs));
            el.textContent = String(texto);
            return el;
        }

        function obtenerDiasMes(rolKey, mesClave) {
            const porRol = (payload && payload[rolKey]) || {};
            if (Array.isArray(porRol[mesClave]) && porRol[mesClave].length > 0) {
                return porRol[mesClave];
            }
            const partes = String(mesClave || '').split('-');
            if (partes.length === 2) {
                const anio = parseInt(partes[0], 10);
                const mes = parseInt(partes[1], 10);
                if (!isNaN(anio) && !isNaN(mes) && mes >= 1 && mes <= 12) {
                    const cantDias = new Date(anio, mes, 0).getDate();
                    const vacios = [];
                    for (let d = 1; d <= cantDias; d++) {
                        vacios.push({ dia: d, altas: 0, bajas: 0 });
                    }
                    return vacios;
                }
            }
            return [];
        }

        function dibujarBarrasDiarias(svg, dias) {
            if (!svg || !Array.isArray(dias) || dias.length === 0) return;

            while (svg.firstChild) {
                svg.removeChild(svg.firstChild);
            }

            const width = 760;
            const height = 275;
            const padTop = 34;
            const padBottom = 44;
            const padLeft = 48;
            const padRight = 18;
            const plotW = width - padLeft - padRight;
            const plotH = height - padTop - padBottom;
            const baseY = padTop + plotH;

            let maxVal = 0;
            dias.forEach(function (item) {
                const a = Math.round(Number(item.altas) || 0);
                const b = Math.round(Number(item.bajas) || 0);
                if (a > maxVal) maxVal = a;
                if (b > maxVal) maxVal = b;
            });

            const ticks = 5;
            const rawMax = maxVal > 0 ? Math.ceil(maxVal) : ticks;
            const yMax = Math.ceil(rawMax / ticks) * ticks;

            for (let t = 0; t <= ticks; t++) {
                const ratio = t / ticks;
                const yPos = baseY - ratio * plotH;
                const valLabel = Math.round(yMax * ratio);

                svg.appendChild(createSvgEl('line', {
                    x1: padLeft,
                    y1: yPos,
                    x2: width - padRight,
                    y2: yPos,
                    stroke: t === 0 ? '#94A39B' : '#E2E8F0',
                    'stroke-width': t === 0 ? '1.5' : '1',
                    'stroke-dasharray': t === 0 ? 'none' : '4 4'
                }));

                svg.appendChild(crearTextoLegible({
                    x: padLeft - 10,
                    y: yPos + 4,
                    'text-anchor': 'end',
                    'font-size': '12',
                    'font-weight': '800',
                    fill: '#475569'
                }, valLabel));
            }

            const count = dias.length;
            const slotW = plotW / count;
            const barGap = 2;
            const barW = Math.max(4.5, Math.min(9.5, (slotW - 4 - barGap) / 2));

            dias.forEach(function (item, idx) {
                const diaNum = item.dia || (idx + 1);
                const altas = Math.round(Number(item.altas) || 0);
                const bajas = Math.round(Number(item.bajas) || 0);

                const centerX = padLeft + slotW * idx + slotW / 2;
                const xAlta = centerX - barGap / 2 - barW;
                const xBaja = centerX + barGap / 2;

                const hAlta = (altas / yMax) * plotH;
                const hBaja = (bajas / yMax) * plotH;
                const yAlta = baseY - hAlta;
                const yBaja = baseY - hBaja;

                svg.appendChild(createSvgEl('rect', {
                    x: xAlta,
                    y: yAlta,
                    width: barW,
                    height: hAlta,
                    rx: '2',
                    fill: '#059669'
                }));

                if (altas > 0) {
                    svg.appendChild(crearTextoLegible({
                        x: xAlta + barW / 2,
                        y: Math.max(padTop - 8, yAlta - 5),
                        'text-anchor': 'middle',
                        'font-size': '11.5',
                        'font-weight': '800',
                        fill: '#064E3B'
                    }, altas));
                }

                svg.appendChild(createSvgEl('rect', {
                    x: xBaja,
                    y: yBaja,
                    width: barW,
                    height: hBaja,
                    rx: '2',
                    fill: '#DC2626'
                }));

                if (bajas > 0) {
                    svg.appendChild(crearTextoLegible({
                        x: xBaja + barW / 2,
                        y: Math.max(padTop - 8, yBaja - 5),
                        'text-anchor': 'middle',
                        'font-size': '11.5',
                        'font-weight': '800',
                        fill: '#7F1D1D'
                    }, bajas));
                }

                svg.appendChild(crearTextoLegible({
                    x: centerX,
                    y: baseY + 22,
                    'text-anchor': 'middle',
                    'font-size': '11',
                    'font-weight': '800',
                    fill: '#173F32'
                }, diaNum));
            });
        }

        function actualizarGraficos() {
            const mesSeleccionado = mesInput.value;
            dibujarBarrasDiarias(svgProf, obtenerDiasMes('profesionales', mesSeleccionado));
            dibujarBarrasDiarias(svgProd, obtenerDiasMes('productores', mesSeleccionado));
        }

        mesInput.addEventListener('change', actualizarGraficos);
        actualizarGraficos();
    }

    document.addEventListener('DOMContentLoaded', function () {
        initMapaJujuy();
        initGraficoRegionesAdmin();
        initGraficoEvolucionMensual();
        initGraficosAltasBajasDiarias();
        renderLucideIcons();
        initPasswordToggles();
        initSearchFilters();
        initFormLoadingStates();
        initConfirmActions();
        initSidebarDrawer();
        initNosotrosCarousel();
        initLoginTabs();
    });
})();
