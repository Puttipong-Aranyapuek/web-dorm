"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { ContactInfo } from "@/app/model/model";

export default function ContactPage() {
    const [contact, setContact] = useState<ContactInfo | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContact();
    }, []);

    const fetchContact = async () => {
        try {
            const res = await api.get("/contact");
            setContact(res.data);
        } catch {
            // Mock data
            setContact({
                phone: "02-123-4567",
                email: "admin@dormitory.com",
                lineId: "@dormmanager",
                address: "123 ถ.สุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110",
                officeHours: "จันทร์ - ศุกร์ 08:00 - 18:00 น.",
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-slate-400">Loading...</p>
            </div>
        );
    }

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Contact Information</h1>
                <p className="mt-1 text-slate-500">How tenants can reach us</p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Contact Card */}
                <div className="p-8 bg-white border border-slate-200 rounded-xl shadow-sm">
                    <h2 className="mb-6 text-xl font-semibold text-slate-800">Contact Details</h2>
                    <div className="space-y-5">
                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center w-10 h-10 text-lg bg-blue-50 rounded-lg shrink-0">
                                📞
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Phone</p>
                                <a href={`tel:${contact?.phone}`} className="text-lg font-semibold text-blue-600 hover:underline">
                                    {contact?.phone}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center w-10 h-10 text-lg bg-green-50 rounded-lg shrink-0">
                                📧
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Email</p>
                                <a href={`mailto:${contact?.email}`} className="text-lg font-semibold text-green-600 hover:underline">
                                    {contact?.email}
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center w-10 h-10 text-lg bg-emerald-50 rounded-lg shrink-0">
                                💬
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">LINE ID</p>
                                <p className="text-lg font-semibold text-emerald-600">{contact?.lineId}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="flex items-center justify-center w-10 h-10 text-lg bg-amber-50 rounded-lg shrink-0">
                                🕐
                            </div>
                            <div>
                                <p className="text-sm font-medium text-slate-500">Office Hours</p>
                                <p className="text-lg font-semibold text-slate-700">{contact?.officeHours}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Address Card */}
                <div className="p-8 bg-white border border-slate-200 rounded-xl shadow-sm">
                    <h2 className="mb-6 text-xl font-semibold text-slate-800">Location</h2>
                    <div className="flex items-start gap-4 mb-6">
                        <div className="flex items-center justify-center w-10 h-10 text-lg bg-red-50 rounded-lg shrink-0">
                            📍
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Address</p>
                            <p className="text-base font-medium text-slate-700">{contact?.address}</p>
                        </div>
                    </div>

                    {/* Placeholder for map */}
                    <div className="flex items-center justify-center h-48 bg-slate-100 rounded-lg border-2 border-dashed border-slate-300">
                        <div className="text-center text-slate-400">
                            <p className="text-3xl mb-2">🗺️</p>
                            <p className="text-sm">Google Maps Integration</p>
                            <p className="text-xs">(Coming soon)</p>
                        </div>
                    </div>
                </div>

                {/* Quick Call-to-Actions */}
                <div className="p-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-sm lg:col-span-2">
                    <h2 className="mb-4 text-xl font-semibold text-white">Need Help?</h2>
                    <p className="mb-6 text-blue-100">
                        Contact us anytime during office hours. For emergencies, call our 24-hour hotline.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a
                            href={`tel:${contact?.phone}`}
                            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-blue-700 bg-white rounded-lg hover:bg-blue-50 transition-colors shadow-sm"
                        >
                            📞 Call Now
                        </a>
                        <a
                            href={`mailto:${contact?.email}`}
                            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors"
                        >
                            📧 Send Email
                        </a>
                        <a
                            href={`https://line.me/ti/p/${contact?.lineId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors"
                        >
                            💬 LINE Chat
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
