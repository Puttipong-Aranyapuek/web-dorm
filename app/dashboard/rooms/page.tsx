"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Room } from "@/app/model/model";

export default function RoomsPage() {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editRate, setEditRate] = useState<number>(0);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        try {
            const res = await api.get("/rooms");
            setRooms(res.data);
        } catch {
            // Mock data
            setRooms([
                { id: 1, roomNumber: "101", floor: 1, type: "Single", rate: 3500, status: "occupied", tenant: "สมชาย ใจดี" },
                { id: 2, roomNumber: "102", floor: 1, type: "Single", rate: 3500, status: "available" },
                { id: 3, roomNumber: "103", floor: 1, type: "Double", rate: 5000, status: "occupied", tenant: "สมหญิง รักเรียน" },
                { id: 4, roomNumber: "201", floor: 2, type: "Double", rate: 5000, status: "maintenance" },
                { id: 5, roomNumber: "202", floor: 2, type: "Suite", rate: 8000, status: "occupied", tenant: "วิชัย สุขสบาย" },
                { id: 6, roomNumber: "203", floor: 2, type: "Single", rate: 3500, status: "available" },
                { id: 7, roomNumber: "301", floor: 3, type: "Suite", rate: 8500, status: "occupied", tenant: "นภา แสนสวย" },
                { id: 8, roomNumber: "302", floor: 3, type: "Double", rate: 5000, status: "available" },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const startEdit = (room: Room) => {
        setEditingId(room.id);
        setEditRate(room.rate);
    };

    const saveRate = async (roomId: number) => {
        try {
            await api.put(`/rooms/${roomId}`, { rate: editRate });
        } catch {
            // Update local state even if API fails for demo
        }
        setRooms((prev) =>
            prev.map((r) => (r.id === roomId ? { ...r, rate: editRate } : r))
        );
        setEditingId(null);
    };

    const statusColor = (status: string) => {
        switch (status) {
            case "available":
                return "bg-green-100 text-green-700";
            case "occupied":
                return "bg-blue-100 text-blue-700";
            case "maintenance":
                return "bg-red-100 text-red-700";
            default:
                return "bg-slate-100 text-slate-700";
        }
    };

    const statusLabel = (status: string) => {
        switch (status) {
            case "available": return "ว่าง";
            case "occupied": return "มีผู้เช่า";
            case "maintenance": return "ซ่อมบำรุง";
            default: return status;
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
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Manage Rooms</h1>
                    <p className="mt-1 text-slate-500">View and edit room rates and statuses</p>
                </div>
                <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                    + Add Room
                </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Room</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Floor</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Type</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Rate (฿/mo)</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Status</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Tenant</th>
                            <th className="px-6 py-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {rooms.map((room) => (
                            <tr key={room.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 font-semibold text-slate-800">{room.roomNumber}</td>
                                <td className="px-6 py-4 text-slate-600">{room.floor}</td>
                                <td className="px-6 py-4 text-slate-600">{room.type}</td>
                                <td className="px-6 py-4">
                                    {editingId === room.id ? (
                                        <input
                                            type="number"
                                            value={editRate}
                                            onChange={(e) => setEditRate(Number(e.target.value))}
                                            className="w-24 px-2 py-1 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    ) : (
                                        <span className="font-medium text-slate-700">
                                            ฿{room.rate.toLocaleString()}
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor(room.status)}`}>
                                        {statusLabel(room.status)}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{room.tenant || "—"}</td>
                                <td className="px-6 py-4">
                                    {editingId === room.id ? (
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => saveRate(room.id)}
                                                className="px-3 py-1 text-xs font-medium text-white bg-green-500 rounded-md hover:bg-green-600"
                                            >
                                                Save
                                            </button>
                                            <button
                                                onClick={() => setEditingId(null)}
                                                className="px-3 py-1 text-xs font-medium text-slate-600 bg-slate-100 rounded-md hover:bg-slate-200"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => startEdit(room)}
                                            className="px-3 py-1 text-xs font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100"
                                        >
                                            Edit Rate
                                        </button>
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
