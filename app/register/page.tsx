"use client";

import { useState } from "react";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ROUTES, AFTER_LOGIN_REDIRECT } from "@/lib/routes";

export default function RegisterPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const register = async () => {
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        if (!username || !password || !fullName) {
            alert("Please fill in all required fields.");
            return;
        }

        setLoading(true);
        try {
            // Step 1: Register — backend expects { username, password, full_name, email }
            await api.post("/auth/register", {
                username,
                password,
                full_name: fullName,
                email,
            });

            // Step 2: Auto-login after register (register API returns user, not token)
            const loginRes = await api.post("/auth/login", {
                username,
                password,
            });

            localStorage.setItem("token", loginRes.data.token);
            router.push(AFTER_LOGIN_REDIRECT);
        } catch (error: unknown) {
            console.error("Register failed:", error);
            if (error && typeof error === "object" && "response" in error) {
                const axiosError = error as { response?: { data?: { message?: string } } };
                alert(axiosError.response?.data?.message || "Registration failed. Username may already be taken.");
            } else {
                alert("Cannot connect to the server. Please make sure the backend is running.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") register();
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-100 to-blue-50">
            <div className="w-full max-w-md p-8 bg-white border border-slate-200 rounded-2xl shadow-lg">
                <div className="mb-8 text-center">
                    <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 text-3xl bg-blue-50 rounded-2xl">
                        🏢
                    </div>
                    <h1 className="text-2xl font-bold text-slate-800">Create Account</h1>
                    <p className="mt-1 text-sm text-slate-500">Register to access the dormitory system</p>
                </div>

                <div className="space-y-4" onKeyDown={handleKeyDown}>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">
                            Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">
                            Email
                        </label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">
                            Username <span className="text-red-500">*</span>
                        </label>
                        <input
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Choose a username"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">
                            Password <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create a password"
                        />
                    </div>
                    <div>
                        <label className="block mb-1 text-sm font-medium text-slate-700">
                            Confirm Password <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="password"
                            className="w-full px-4 py-3 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm your password"
                        />
                    </div>
                    <button
                        className="w-full px-4 py-3 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 focus:ring-4 focus:ring-green-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={register}
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Create Account"}
                    </button>
                </div>

                <p className="mt-6 text-sm text-center text-slate-500">
                    Already have an account?{" "}
                    <Link href={ROUTES.LOGIN} className="font-semibold text-blue-600 hover:underline">
                        Sign In
                    </Link>
                </p>
            </div>
        </div>
    );
}
