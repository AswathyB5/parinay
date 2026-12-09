// Sends an enquiry email through Web3Forms (https://web3forms.com).
// The access key is public by design (it only allows sending to the inbox it was created for).
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'e5090e0d-805f-4bbd-ab15-962f35a9ecdc';

const clean = (v) => {
    if (Array.isArray(v)) return v.filter(Boolean).join(', ') || '—';
    const s = (v ?? '').toString().trim();
    return s || '—';
};

/** fields: { 'Label': value, ... } — returns true when Web3Forms accepted it. */
export async function sendWeb3Form(subject, fields = {}, replyTo) {
    try {
        const body = {
            access_key: ACCESS_KEY,
            subject,
            from_name: 'Parinay Weddings Website',
            template: 'table',
        };
        Object.entries(fields).forEach(([k, v]) => { body[k] = clean(v); });
        if (replyTo) body.email = replyTo;
        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(body),
        });
        const data = await res.json().catch(() => ({}));
        return !!data.success;
    } catch (err) {
        console.error('[Web3Forms] send failed:', err);
        return false;
    }
}

/** Standard field set for the quick-quote style forms (/api/inquiries payload). */
export function inquiryFields(p) {
    return {
        'Form Type': p.type,
        'Name': p.name,
        'Phone / WhatsApp': p.phone,
        'Email': p.email,
        'Wedding Date': p.weddingDate,
        'Wedding Location': p.weddingLocation || p.address,
        'Guest Count': p.guestCount,
        'Service Required': p.serviceRequired,
        'Message': p.message,
    };
}
