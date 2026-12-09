import Inquiry from '../../models/Inquiry.js';
import { connectDB } from '../_lib/db.js';
import { requireAdmin } from '../_lib/auth.js';

export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            await connectDB();
            const {
                type,
                name,
                email,
                phone,
                address,
                weddingDate,
                weddingLocation,
                guestCount,
                serviceRequired,
                message,
                brideName,
                groomName,
                city,
                events,
                servicesRequired,
                budget,
            } = req.body || {};

            if (!type) {
                return res.status(400).json({ success: false, error: 'Inquiry type is required.' });
            }

            const inquiry = new Inquiry({
                type,
                name,
                email,
                phone,
                address,
                weddingDate,
                weddingLocation,
                guestCount,
                serviceRequired,
                message,
                brideName,
                groomName,
                city,
                events,
                servicesRequired,
                budget,
            });

            await inquiry.save();
            return res.status(200).json({
                success: true,
                message: 'Inquiry submitted successfully.',
                data: inquiry,
            });
        } catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }

    if (req.method === 'GET') {
        const session = requireAdmin(req, res);
        if (!session) return;

        try {
            await connectDB();
            const inquiries = await Inquiry.find().sort({ createdAt: -1 }).lean();
            return res.status(200).json({ success: true, data: inquiries });
        } catch (error) {
            return res.status(500).json({ success: false, error: error.message });
        }
    }

    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ success: false, error: `Method ${req.method} not allowed.` });
}
