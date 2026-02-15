"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Info } from "@/app/model/model";

export default function DashboardHome() {
    const [info, setInfo] = useState<Info | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const res = await api.get("/dorm-info");
            setInfo(res.data);
        } catch {
            // Mock data for demo
            setInfo({
                totalRooms: 120,
                occupiedRooms: 98,
                revenue: 294000,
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

    const occupancyRate = info
        ? Math.round((info.occupiedRooms / info.totalRooms) * 100)
        : 0;
    const availableRooms = info ? info.totalRooms - info.occupiedRooms : 0;

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
                <p className="mt-1 text-slate-500">Overview of your dormitory system</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
                {/* Total Rooms */}
                <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Total Rooms</p>
                            <p className="mt-2 text-3xl font-bold text-slate-800">{info?.totalRooms ?? 0}</p>
                        </div>
                        <div className="flex items-center justify-center w-12 h-12 text-2xl bg-blue-50 rounded-xl">
                            🏠
                        </div>
                    </div>
                </div>

                {/* Occupied */}
                <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Occupied</p>
                            <p className="mt-2 text-3xl font-bold text-green-600">{info?.occupiedRooms ?? 0}</p>
                        </div>
                        <div className="flex items-center justify-center w-12 h-12 text-2xl bg-green-50 rounded-xl">
                            👥
                        </div>
                    </div>
                </div>

                {/* Available */}
                <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Available</p>
                            <p className="mt-2 text-3xl font-bold text-amber-600">{availableRooms}</p>
                        </div>
                        <div className="flex items-center justify-center w-12 h-12 text-2xl bg-amber-50 rounded-xl">
                            🔑
                        </div>
                    </div>
                </div>

                {/* Revenue */}
                <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Revenue</p>
                            <p className="mt-2 text-3xl font-bold text-blue-600">
                                ฿{info?.revenue?.toLocaleString() ?? 0}
                            </p>
                        </div>
                        <div className="flex items-center justify-center w-12 h-12 text-2xl bg-blue-50 rounded-xl">
                            💰
                        </div>
                    </div>
                </div>
            </div>

            {/* Occupancy Bar */}
            <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
                <h2 className="mb-4 text-lg font-semibold text-slate-800">Occupancy Rate</h2>
                <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-700"
                        style={{ width: `${occupancyRate}%` }}
                    />
                </div>
                <p className="mt-2 text-sm text-slate-500">
                    {occupancyRate}% occupied — {info?.occupiedRooms} of {info?.totalRooms} rooms
                </p>
            </div>
        </div>
    );
}
