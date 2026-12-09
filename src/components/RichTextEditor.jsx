import React, { useRef, useEffect, useState } from 'react';
import { sanitizeHtml, legacyToHtml } from '../utils/richText';
import { API } from '../context/ContentContext';

const COLORS = ['#000000', '#3a1219', '#C5A059', '#b91c1c', '#c2410c', '#15803d', '#1d4ed8', '#7e22ce', '#6b7280'];

const btn = {
    padding: '5px 10px', fontSize: '0.8rem', border: '1px solid #d6d0c4', background: '#fff',
    borderRadius: 4, cursor: 'pointer', lineHeight: 1.2, minWidth: 32,
};

const Btn = ({ label, title, onClick, style }) => (
    <button type="button" title={title} style={{ ...btn, ...style }}
        onMouseDown={(e) => e.preventDefault()} onClick={onClick}>{label}</button>
);

/** WYSIWYG editor: select text and click a button — no symbols shown. Stores clean HTML. */
export default function RichTextEditor({ value, onChange, minHeight = 340 }) {
    const ref = useRef(null);
    const lastEmitted = useRef(null);
    const savedRange = useRef(null);
    const [colorOpen, setColorOpen] = useState(false);

    // Load value (converting old plain-text posts) — only when it changed from outside.
    useEffect(() => {
        if (!ref.current) return;
        if (value === lastEmitted.current) return;
        ref.current.innerHTML = sanitizeHtml(legacyToHtml(value));
        lastEmitted.current = value;
    }, [value]);

    const emit = () => {
        if (!ref.current) return;
        const html = ref.current.innerHTML === '<br>' ? '' : ref.current.innerHTML;
        lastEmitted.current = html;
        onChange(html);
    };

    const run = (cmd, arg = null) => {
        ref.current.focus();
        document.execCommand('styleWithCSS', false, true);
        document.execCommand(cmd, false, arg);
        emit();
    };

    const saveSel = () => {
        const sel = window.getSelection();
        if (sel && sel.rangeCount && ref.current?.contains(sel.anchorNode)) savedRange.current = sel.getRangeAt(0).cloneRange();
    };
    const restoreSel = () => {
        ref.current.focus();
        const sel = window.getSelection();
        if (savedRange.current) { sel.removeAllRanges(); sel.addRange(savedRange.current); }
    };

    const addLink = () => {
        saveSel();
        const url = window.prompt('Paste the link (https://…)');
        if (!url) return;
        restoreSel();
        const href = /^(https?:|mailto:|tel:|\/)/i.test(url.trim()) ? url.trim() : `https://${url.trim()}`;
        const sel = window.getSelection();
        if (sel.isCollapsed) document.execCommand('insertHTML', false, `<a href="${href}">${href}</a>`);
        else document.execCommand('createLink', false, href);
        emit();
    };

    const fileRef = useRef(null);
    const [uploading, setUploading] = useState(false);

    const uploadImages = async (files) => {
        const list = [...files];
        if (!list.length) return;
        setUploading(true);
        for (const file of list) {
            try {
                const fd = new FormData();
                fd.append('file', file);
                const res = await fetch(`${API}/api/upload`, { method: 'POST', body: fd, credentials: 'include' });
                const data = await res.json();
                if (data.success && data.url) {
                    restoreSel();
                    document.execCommand('insertHTML', false, `<img src="${data.url}" alt="">`);
                    emit();
                    saveSel();
                } else {
                    window.alert('Image upload failed — try again.');
                }
            } catch {
                window.alert('Could not reach the upload server.');
            }
        }
        setUploading(false);
        if (fileRef.current) fileRef.current.value = '';
    };

    const setColor = (c) => { restoreSel(); run('foreColor', c); setColorOpen(false); };

    const onPaste = (e) => {
        e.preventDefault();
        const imgs = [...(e.clipboardData.files || [])].filter(f => f.type.startsWith('image/'));
        if (imgs.length) { saveSel(); uploadImages(imgs); return; }
        const html = e.clipboardData.getData('text/html');
        const text = e.clipboardData.getData('text/plain');
        const out = html ? sanitizeHtml(html) : legacyToHtml(text);
        document.execCommand('insertHTML', false, out || text);
        emit();
    };

    return (
        <div className="rte" style={{ border: '1px solid #d6d0c4', borderRadius: 6, background: '#fff' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: 8, borderBottom: '1px solid #e7e2d6', background: '#faf7f1', position: 'sticky', top: 0, zIndex: 2 }}>
                <Btn label={<b>B</b>} title="Bold" onClick={() => run('bold')} />
                <Btn label={<i>I</i>} title="Italic" onClick={() => run('italic')} />
                <Btn label={<u>U</u>} title="Underline" onClick={() => run('underline')} />
                <Btn label={<s>S</s>} title="Strikethrough" onClick={() => run('strikeThrough')} />
                <span style={{ width: 1, background: '#ddd', margin: '0 2px' }} />
                <Btn label="Heading" title="Sub-heading" onClick={() => run('formatBlock', 'h3')} />
                <Btn label="Paragraph" title="Normal paragraph" onClick={() => run('formatBlock', 'p')} />
                <Btn label="Quote" title="Quote" onClick={() => run('formatBlock', 'blockquote')} />
                <span style={{ width: 1, background: '#ddd', margin: '0 2px' }} />
                <Btn label="• List" title="Bulleted list" onClick={() => run('insertUnorderedList')} />
                <Btn label="1. List" title="Numbered list" onClick={() => run('insertOrderedList')} />
                <span style={{ width: 1, background: '#ddd', margin: '0 2px' }} />
                <div style={{ position: 'relative' }}>
                    <Btn label={<span>A<span style={{ display: 'inline-block', width: 14, height: 3, background: '#C5A059', marginLeft: 3, verticalAlign: 'middle' }} /></span>}
                        title="Text colour" onClick={() => { saveSel(); setColorOpen(o => !o); }} />
                    {colorOpen && (
                        <div style={{ position: 'absolute', top: '110%', left: 0, background: '#fff', border: '1px solid #d6d0c4', borderRadius: 6, padding: 8, display: 'flex', gap: 6, flexWrap: 'wrap', width: 170, zIndex: 5, boxShadow: '0 6px 18px rgba(0,0,0,.12)' }}>
                            {COLORS.map((c) => (
                                <button key={c} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => setColor(c)}
                                    style={{ width: 22, height: 22, borderRadius: '50%', border: '1px solid #ccc', background: c, cursor: 'pointer' }} title={c} />
                            ))}
                            <label style={{ fontSize: '0.7rem', display: 'flex', alignItems: 'center', gap: 4, width: '100%' }}>
                                Custom <input type="color" onChange={(e) => setColor(e.target.value)} />
                            </label>
                        </div>
                    )}
                </div>
                <Btn label="🔗 Link" title="Add link to selected text" onClick={addLink} />
                <Btn label="Unlink" title="Remove link" onClick={() => run('unlink')} />
                <span style={{ width: 1, background: '#ddd', margin: '0 2px' }} />
                <Btn label={uploading ? 'Uploading…' : '🖼 Image'} title="Upload and insert an image" onClick={() => { saveSel(); fileRef.current?.click(); }} />
                <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => uploadImages(e.target.files)} />
                <Btn label="Clear" title="Remove formatting" onClick={() => run('removeFormat')} />
            </div>
            <div
                ref={ref}
                contentEditable
                suppressContentEditableWarning
                onInput={emit}
                onBlur={emit}
                onPaste={onPaste}
                onKeyUp={saveSel}
                onMouseUp={saveSel}
                className="rte__area pw-richtext"
                style={{ minHeight, padding: '16px 18px', outline: 'none', lineHeight: 1.7, fontSize: '0.98rem', overflowY: 'auto', maxHeight: 640 }}
            />
        </div>
    );
}
