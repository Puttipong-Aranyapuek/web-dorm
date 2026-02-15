"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { MaintenanceRequest } from "@/app/model/model";

export default function MaintenancePage() {
    const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRequests();
    }, []);

    const fetchRequests = async () => {
        try {
            const res = await api.get("/maintenance");
            setRequests(res.data);
        } catch {
            // Mock data
            setRequests([
                { id: 1, roomNumber: "101", reportedBy: "สมชาย ใจดี", issue: "น้ำรั่วในห้องน้ำ", status: "pending", createdAt: "2026-02-10" },
                { id: 2, roomNumber: "103", reportedBy: "สมหญิง รักเรียน", issue: "แอร์ไม่เย็น", status: "in_progress", createdAt: "2026-02-12" },
                { id: 3, roomNumber: "202", reportedBy: "วิชัย สุขสบาย", issue: "กุญแจประตูชำรุด", status: "completed", createdAt: "2026-02-08" },
                { id: 4, roomNumber: "301", reportedBy: "นภา แสนสวย", issue: "หลอดไฟห้องนอนเสีย", status: "pending", createdAt: "2026-02-14" },
                { id: 5, roomNumber: "101", reportedBy: "สมชาย ใจดี", issue: "ฝักบัวน้ำไม่ออก", status: "in_progress", createdAt: "2026-02-13" },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const statusColor = (status: string) => {
        switch (status) {
            case "pending": return "bg-amber-100 text-amber-700";
            case "in_progress": return "bg-blue-100 text-blue-700";
            case "completed": return "bg-green-100 text-green-700";
            default: return "bg-slate-100 text-slate-700";
        }
    };

    const statusLabel = (status: string) => {
        switch (status) {
            case "pending": return "รอดำเนินการ";
            case "in_progress": return "กำลังดำเนินการ";
            case "completed": return "เสร็จสิ้น";
            default: return status;
        }
    };

    const updateStatus = async (id: number, newStatus: MaintenanceRequest["status"]) => {
        try {
            await api.put(`/maintenance/${id}`, { status: newStatus });
        } catch {
            // Update local for demo
        }
        setRequests((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-slate-400">Loading...</p>
            </div>
        );
    }

    const pendingCount = requests.filter(r => r.status === "pending").length;
    const inProgressCount = requests.filter(r => r.status === "in_progress").length;

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Maintenance Requests</h1>
                <p className="mt-1 text-slate-500">View and manage reported issues from tenants</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 mb-6 sm:grid-cols-3">
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
                    <p className="text-sm text-amber-600 font-medium">Pending</p>
                    <p className="text-2xl font-bold text-amber-700">{pendingCount}</p>
                </div>
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                    <p className="text-sm text-blue-600 font-medium">In Progress</p>
                    <p className="text-2xl font-bold text-blue-700">{inProgressCount}</p>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                    <p className="text-sm text-green-600 font-medium">Total Requests</p>
                    <p className="text-2xl font-bold text-green-700">{requests.length}</p>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Room</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Reported By</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Issue</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Date</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {requests.map((req) => (
                            <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-semibold text-slate-800">{req.roomNumber}</td>
                                <td className="px-6 py-4 text-slate-600">{req.reportedBy}</td>
                                <td className="px-6 py-4 text-slate-600">{req.issue}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor(req.status)}`}>
                                        {statusLabel(req.status)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-500 text-sm">{req.createdAt}</td>
                                <td className="px-6 py-4">
                                    {req.status === "pending" && (
                                        <button
                                            onClick={() => updateStatus(req.id, "in_progress")}
                                            className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
                                        >
                                            Start
                                        </button>
                                    )}
                                    {req.status === "in_progress" && (
                                        <button
                                            onClick={() => updateStatus(req.id, "completed")}
                                            className="px-3 py-1 text-xs font-medium text-green-600 bg-green-50 rounded-md hover:bg-green-100"
                                        >
                                            Complete
                                        </button>
                                    )}
                                    {req.status === "completed" && (
                                        <span className="text-xs text-slate-400">Done ✓</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
