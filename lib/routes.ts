/**
 * Route Configuration
 * ==================
 * จัดการ path ทั้งหมดของระบบ
 *
 * Route Structure:
 *   /                          → Redirect to /login
 *   /login                     → Login Page
 *   /register                  → Register Page
 *   /dashboard                 → Dashboard Overview (stats, occupancy)
 *   /dashboard/rooms           → Room Management (view/edit rates)
 *   /dashboard/maintenance     → Maintenance Requests (reported issues)
 *   /dashboard/contact         → Contact Information
 */

export const ROUTES = {
    // Auth
    LOGIN: "/login",
    REGISTER: "/register",

    // Dashboard
    DASHBOARD: "/dashboard",
    ROOMS: "/dashboard/rooms",
    MAINTENANCE: "/dashboard/maintenance",
    CONTACT: "/dashboard/contact",
} as const;

/**
 * Sidebar menu items — used by components/Sidebar.tsx
 */
export const SIDEBAR_MENU = [
    { label: "📊 Dashboard", href: ROUTES.DASHBOARD },
    { label: "🏠 Manage Rooms", href: ROUTES.ROOMS },
    { label: "🔧 Maintenance", href: ROUTES.MAINTENANCE },
    { label: "📞 Contact", href: ROUTES.CONTACT },
];

/**
 * Public routes that don't require authentication
 */
export const PUBLIC_ROUTES = [ROUTES.LOGIN, ROUTES.REGISTER];

/**
 * Default redirect after login
 */
export const AFTER_LOGIN_REDIRECT = ROUTES.DASHBOARD;
