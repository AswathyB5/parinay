// Helpers for the blog rich-text editor: HTML sanitising + converting old plain-text posts.

const ALLOWED_TAGS = new Set(['P', 'BR', 'STRONG', 'B', 'EM', 'I', 'U', 'S', 'H2', 'H3', 'H4', 'UL', 'OL', 'LI', 'A', 'SPAN', 'BLOCKQUOTE', 'DIV', 'FONT', 'IMG']);
const ALLOWED_STYLES = ['width', 'max-width', 'color', 'background-color', 'font-weight', 'font-style', 'text-decoration', 'text-align', 'font-size'];
const SAFE_COLOR = /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|[a-z]+)$/i;

export const isHtmlContent = (text) => /^\s*<(p|h[2-4]|div|ul|ol|blockquote|strong|b|em|span|a|img)[\s>]/i.test(text || '');

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const safeHref = (href) => /^(https?:|mailto:|tel:|\/|#)/i.test((href || '').trim());

export function sanitizeHtml(html) {
    if (typeof DOMParser === 'undefined') return '';
    const doc = new DOMParser().parseFromString(`<body>${html || ''}</body>`, 'text/html');

    const clean = (node) => {
        [...node.childNodes].forEach((child) => {
            if (child.nodeType === 3) return; // text
            if (child.nodeType !== 1) { child.remove(); return; }
            if (!ALLOWED_TAGS.has(child.tagName)) {
                if (['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'LINK', 'META'].includes(child.tagName)) { child.remove(); return; }
                clean(child);
                child.replaceWith(...child.childNodes); // unwrap unknown tag, keep text
                return;
            }
            const keep = {};
            if (child.tagName === 'IMG') {
                const src = child.getAttribute('src') || '';
                if (!/^(https?:\/\/|\/)/i.test(src)) { child.remove(); return; }
                keep.src = src;
                keep.alt = child.getAttribute('alt') || '';
                keep.loading = 'lazy';
            }
            if (child.tagName === 'A') {
                const href = child.getAttribute('href');
                if (safeHref(href)) {
                    keep.href = href;
                    if (/^https?:/i.test(href)) { keep.target = '_blank'; keep.rel = 'noopener noreferrer'; }
                }
            }
            if (child.tagName === 'FONT' && child.getAttribute('color') && SAFE_COLOR.test(child.getAttribute('color'))) {
                keep.style = `color:${child.getAttribute('color')}`;
            }
            const style = child.getAttribute('style');
            if (style) {
                const kept = style.split(';').map((d) => d.split(':')).filter(([k, v]) => k && v)
                    .map(([k, v]) => [k.trim().toLowerCase(), v.trim()])
                    .filter(([k, v]) => ALLOWED_STYLES.includes(k) && !/url\(|expression|javascript/i.test(v));
                if (kept.length) keep.style = kept.map(([k, v]) => `${k}:${v}`).join(';');
            }
            [...child.attributes].forEach((a) => child.removeAttribute(a.name));
            Object.entries(keep).forEach(([k, v]) => child.setAttribute(k, v));
            clean(child);
        });
    };
    clean(doc.body);
    return doc.body.innerHTML;
}

const inline = (raw) => {
    let t = escapeHtml(raw);
    t = t.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|tel:|\/)[^)\s]+)\)/g, '<a href="$2">$1</a>');
    t = t.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2">$2</a>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/###([^#]+)###/g, '<strong>$1</strong>');
    t = t.replace(/\[\[([^\]]+)\]\]/g, '<em style="color:#C5A059">$1</em>');
    t = t.replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
    return t;
};

/** Old posts are plain text (blank line = paragraph, ### = heading, **bold**, [[beige]]). */
export function legacyToHtml(text) {
    const raw = (text || '').replace(/\r\n?/g, '\n').trim();
    if (!raw) return '';
    if (isHtmlContent(raw)) return raw;
    const blocks = /\n\s*\n/.test(raw) ? raw.split(/\n\s*\n/) : raw.split('\n');
    return blocks.map((b) => b.trim()).filter(Boolean).map((b) => {
        if (/^###\s*[^#]/.test(b) && !/^###[^#\n]+###$/.test(b)) {
            return `<h3>${inline(b.replace(/^###\s*/, ''))}</h3>`;
        }
        return `<p>${inline(b).replace(/\n/g, '<br>')}</p>`;
    }).join('');
}
