"use client";

import { useState } from "react";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ROUTES, AFTER_LOGIN_REDIRECT } from "@/lib/routes";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const login = async () => {
        setLoading(true);
        try {
            const res = await api.post("/auth/login", {
                username,
                password,
            });

            localStorage.setItem("token", res.data.token);
            router.push(AFTER_LOGIN_REDIRECT);
        } catch (err: unknown) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const error = err as any;
            console.error("Login failed — full error:", error);
            console.error("Response data:", error?.response?.data);
            console.error("Status:", error?.response?.status);

            const msg = error?.response?.data?.message
                || error?.message
                || "Login failed.";
            alert(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") login();
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-blue-50">
            <div className="w-full max-w-md p-8 bg-white border border-slate-200 rounded-2xl shadow-lg">
                <div className="mb-8 text-center">
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-3xl bg-blue-50 rounded-2xl">
                        🏢
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800">Dorm Manager</h1>
                    <p className="mt-1 text-sm text-slate-500">Sign in to manage your dormitory</p>
                </div>

                <div className="space-y-4" onKeyDown={handleKeyDown}>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">Username</label>
                        <input
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">Password</label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                        />
                    </div>
                    <button
                        className="w-full px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={login}
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </div>

                <p className="mt-6 text-sm text-center text-slate-500">
                    Don&apos;t have an account?{" "}
                    <Link href={ROUTES.REGISTER} className="font-semibold text-blue-600 hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
