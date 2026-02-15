"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SIDEBAR_MENU, ROUTES } from "@/lib/routes";

export default function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const logout = () => {
        localStorage.removeItem("token");
        router.push(ROUTES.LOGIN);
    };

    return (
        <aside className="flex flex-col w-64 min-h-screen text-white bg-gradient-to-b from-slate-800 to-slate-900 shadow-xl">
            {/* Logo / Brand */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-700">
                <div className="flex items-center justify-center w-10 h-10 text-lg font-bold rounded-lg bg-blue-500">
                    🏢
                </div>
                <div>
                    <h1 className="text-lg font-bold tracking-tight">Dorm Manager</h1>
                    <p className="text-xs text-slate-400">Management System</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-4 space-y-1">
                {SIDEBAR_MENU.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
                                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                                }`}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-slate-700">
                <button
                    onClick={logout}
                    className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-400 rounded-lg transition-colors hover:bg-red-500/10 hover:text-red-300"
                >
                    🚪 Logout
                </button>
            </div>
        </aside>
    );
}
