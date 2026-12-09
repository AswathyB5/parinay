import { useEffect } from 'react';

const setMeta = (attr, name, content) => {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attr}="${name}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
};

/** Applies the admin-editable SEO title + meta description to the document. */
export default function useSeo(title, description) {
    useEffect(() => {
        if (title) document.title = title;
        setMeta('name', 'description', description);
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
    }, [title, description]);
}
