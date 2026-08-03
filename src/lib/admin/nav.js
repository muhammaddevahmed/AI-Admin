import { LayoutDashboard, Users, Wrench, MessagesSquare, BrainCircuit, Plug, CreditCard, Megaphone, Mail, BarChart3, ShieldCheck, Settings, ScrollText, } from "lucide-react";
export const NAV = [
    { label: "Dashboard", icon: LayoutDashboard, path: "" },
    {
        label: "Users",
        icon: Users,
        items: [
            { label: "All Users", path: "users/all" },
            { label: "Roles", path: "users/roles" },
            { label: "Suspended", path: "users/suspended" },
            { label: "Subscriptions", path: "users/subscriptions" },
        ],
    },
    {
        label: "Tools",
        icon: Wrench,
        items: [
            { label: "All Tools", path: "tools/all" },
            { label: "Pending Review", path: "tools/pending" },
            { label: "Approved", path: "tools/approved" },
            { label: "Rejected", path: "tools/rejected" },
            { label: "Featured", path: "tools/featured" },
            { label: "Categories", path: "tools/categories" },
            { label: "Tags", path: "tools/tags" },
        ],
    },
    {
        label: "Community",
        icon: MessagesSquare,
        items: [
            { label: "Discussions", path: "community/discussions" },
            { label: "Comments", path: "community/comments" },
            { label: "Reports", path: "community/reports" },
            { label: "Communities", path: "community/communities" },
            { label: "Moderators", path: "community/moderators" },
        ],
    },
    {
        label: "AI Management",
        icon: BrainCircuit,
        items: [
            { label: "AI Dashboard", path: "ai/dashboard" },
            { label: "AI Security Center", path: "ai/security" },
            { label: "AI Verdicts", path: "ai/verdicts" },
            { label: "AI Logs", path: "ai/logs" },
            { label: "AI Prompt Config", path: "ai/prompts" },
            { label: "AI Moderation", path: "ai/moderation" },
            { label: "AI Score Configuration", path: "ai/scoring" },
        ],
    },
    {
        label: "API Management",
        icon: Plug,
        items: [
            { label: "API Dashboard", path: "api/dashboard" },
            { label: "Plans", path: "api/plans" },
            { label: "Keys", path: "api/keys" },
            { label: "Analytics", path: "api/analytics" },
            { label: "Failed Requests", path: "api/failed" },
        ],
    },
    {
        label: "Billing",
        icon: CreditCard,
        items: [
            { label: "Plans", path: "billing/plans" },
            { label: "Customers", path: "billing/customers" },
            { label: "Payments", path: "billing/payments" },
            { label: "Coupons", path: "billing/coupons" },
            { label: "Refunds", path: "billing/refunds" },
        ],
    },
    {
        label: "Advertisements",
        icon: Megaphone,
        items: [
            { label: "Campaigns", path: "ads/campaigns" },
            { label: "Sponsored Listings", path: "ads/sponsored" },
            { label: "Homepage Cards", path: "ads/cards" },
            { label: "Banner Manager", path: "ads/banners" },
            { label: "Analytics", path: "ads/analytics" },
        ],
    },
    {
        label: "Emails",
        icon: Mail,
        items: [
            { label: "Email Campaigns", path: "emails/campaigns" },
            { label: "Templates", path: "emails/templates" },
            { label: "Weekly Digest", path: "emails/digest" },
            { label: "Push Notifications", path: "emails/push" },
            { label: "Delivery Reports", path: "emails/delivery" },
        ],
    },
    {
        label: "Reports",
        icon: BarChart3,
        items: [
            { label: "Users", path: "reports/users" },
            { label: "Tools", path: "reports/tools" },
            { label: "Community", path: "reports/community" },
            { label: "Revenue", path: "reports/revenue" },
            { label: "AI", path: "reports/ai" },
            { label: "API", path: "reports/api" },
            { label: "Advertisements", path: "reports/ads" },
        ],
    },
    {
        label: "Security",
        icon: ShieldCheck,
        items: [
            { label: "Spam Detection", path: "security/spam" },
            { label: "Threat Detection", path: "security/threats" },
            { label: "Suspicious Logins", path: "security/logins" },
            { label: "Blacklisted IPs", path: "security/ips" },
            { label: "Audit Logs", path: "security/audit" },
            { label: "Two Factor", path: "security/2fa" },
            { label: "Backups", path: "security/backups" },
        ],
    },
    {
        label: "Platform Settings",
        icon: Settings,
        items: [
            { label: "Website", path: "settings/website" },
            { label: "Homepage", path: "settings/homepage" },
            { label: "Categories", path: "settings/categories" },
            { label: "Tags", path: "settings/tags" },
            { label: "SEO", path: "settings/seo" },
            { label: "Social Links", path: "settings/social" },
            { label: "AI Settings", path: "settings/ai" },
            { label: "Terms", path: "settings/terms" },
            { label: "Privacy", path: "settings/privacy" },
            { label: "Announcement Bar", path: "settings/announcement" },
            { label: "Feature Flags", path: "settings/flags" },
            { label: "Maintenance Mode", path: "settings/maintenance" },
        ],
    },
    {
        label: "Logs",
        icon: ScrollText,
        items: [
            { label: "User Logs", path: "logs/user" },
            { label: "Admin Logs", path: "logs/admin" },
            { label: "API Logs", path: "logs/api" },
            { label: "AI Logs", path: "logs/ai" },
            { label: "Email Logs", path: "logs/email" },
            { label: "Payment Logs", path: "logs/payment" },
            { label: "Error Logs", path: "logs/error" },
            { label: "Security Logs", path: "logs/security" },
        ],
    },
];
export function findNav(path) {
    for (const group of NAV) {
        if (group.path === path)
            return { group };
        const item = group.items?.find((i) => i.path === path);
        if (item)
            return { group, item };
    }
    return null;
}
