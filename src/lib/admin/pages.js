const STATUS = (o) => [{ key: "status", label: "Status", options: o }];
export const PAGES = {
    /* ---------------- Users ---------------- */
    "users/all": {
        title: "All Users", description: "Every registered account on the platform.",
        kind: "table", archetype: "user", count: 96, createLabel: "Invite user",
        filters: [
            { key: "status", label: "Status", options: ["Active", "Pending", "Suspended", "Banned"] },
            { key: "role", label: "Role", options: ["Admin", "Moderator", "Creator", "Member"] },
            { key: "plan", label: "Plan", options: ["Free", "Pro", "Team", "Enterprise"] },
        ],
        metrics: [
            { label: "Total users", value: "48,912", delta: 6.4 },
            { label: "Active 30d", value: "21,404", delta: 3.1 },
            { label: "New this week", value: "1,286", delta: 12.8 },
            { label: "Suspended", value: "312", delta: -4.2 },
        ],
    },
    "users/roles": { title: "Roles & Permissions", description: "Role definitions and assigned members.", kind: "table", archetype: "role", count: 12, createLabel: "New role" },
    "users/suspended": {
        title: "Suspended Users", description: "Accounts restricted by moderation or AI risk signals.",
        kind: "table", archetype: "user", count: 40, preset: { key: "status", value: "Suspended" },
        filters: [{ key: "role", label: "Role", options: ["Admin", "Moderator", "Creator", "Member"] }],
    },
    "users/subscriptions": { title: "User Subscriptions", description: "Plan assignment and billing state per user.", kind: "table", archetype: "user", count: 60, filters: [{ key: "plan", label: "Plan", options: ["Free", "Pro", "Team", "Enterprise"] }] },
    /* ---------------- Tools ---------------- */
    "tools/all": {
        title: "All Tools", description: "Every AI tool listed in the directory.",
        kind: "table", archetype: "tool", count: 84, createLabel: "Submit tool",
        filters: [
            { key: "status", label: "Status", options: ["Approved", "Pending", "Rejected", "Featured"] },
            { key: "verdict", label: "AI verdict", options: ["Legitimate", "Needs review", "Low quality", "Likely spam"] },
        ],
        metrics: [
            { label: "Listed tools", value: "3,942", delta: 4.8 },
            { label: "Pending review", value: "128", delta: 22.5 },
            { label: "Avg AI score", value: "74.2", delta: 1.6 },
            { label: "Featured", value: "36", delta: 0 },
        ],
    },
    "tools/pending": { title: "Pending Review", description: "Submissions waiting for human approval after AI triage.", kind: "table", archetype: "tool", count: 42, preset: { key: "status", value: "Pending" }, filters: [{ key: "verdict", label: "AI verdict", options: ["Legitimate", "Needs review", "Low quality", "Likely spam"] }] },
    "tools/approved": { title: "Approved Tools", description: "Live listings visible in the public directory.", kind: "table", archetype: "tool", count: 60, preset: { key: "status", value: "Approved" } },
    "tools/rejected": { title: "Rejected Tools", description: "Submissions declined by moderators or AI verdicts.", kind: "table", archetype: "tool", count: 34, preset: { key: "status", value: "Rejected" } },
    "tools/featured": { title: "Featured Tools", description: "Hand-picked listings promoted across the platform.", kind: "table", archetype: "tool", count: 24, preset: { key: "status", value: "Featured" } },
    "tools/categories": { title: "Tool Categories", description: "Directory taxonomy and category performance.", kind: "table", archetype: "taxonomy", count: 18, createLabel: "New category" },
    "tools/tags": { title: "Tool Tags", description: "Tags used for filtering and discovery.", kind: "table", archetype: "taxonomy", count: 26, createLabel: "New tag" },
    /* ---------------- Community ---------------- */
    "community/discussions": { title: "Discussions", description: "Threads across every community.", kind: "table", archetype: "post", count: 70, createLabel: "New discussion", filters: STATUS(["Open", "Pinned", "Locked", "Removed"]) },
    "community/comments": { title: "Comments", description: "All comments with moderation state.", kind: "table", archetype: "comment", count: 80, filters: STATUS(["Visible", "Flagged", "Removed"]) },
    "community/reports": { title: "Spam Reports", description: "User reports queued for moderator action.", kind: "table", archetype: "comment", count: 36, preset: { key: "status", value: "Flagged" } },
    "community/communities": { title: "Communities", description: "Spaces, membership and activity levels.", kind: "table", archetype: "taxonomy", count: 12, createLabel: "New community" },
    "community/moderators": { title: "Moderators", description: "Users with moderation privileges.", kind: "table", archetype: "user", count: 22, preset: { key: "role", value: "Moderator" }, createLabel: "Add moderator" },
    /* ---------------- AI ---------------- */
    "ai/dashboard": { title: "AI Control Center", description: "Live AI activity, quality metrics and verdict throughput.", kind: "ai-dashboard" },
    "ai/security": { title: "AI Spam & Threat Intelligence", description: "Autonomous monitoring across accounts, content, votes and API traffic.", kind: "ai-security" },
    "ai/verdicts": { title: "AI Verdicts", description: "Every verdict generated for submissions and content.", kind: "table", archetype: "tool", count: 64, filters: [{ key: "verdict", label: "Verdict", options: ["Legitimate", "Needs review", "Low quality", "Likely spam"] }] },
    "ai/logs": { title: "AI Logs", description: "Model calls, latency and confidence for every request.", kind: "table", archetype: "log", count: 90, filters: [{ key: "level", label: "Level", options: ["info", "warning", "error", "critical"] }] },
    "ai/prompts": {
        title: "AI Prompt Configuration", description: "System prompts used by each AI pipeline.",
        kind: "settings",
        groups: [
            { title: "Review pipeline", description: "Prompt used when scoring new tool submissions.", fields: [
                    { key: "reviewPrompt", label: "Submission review prompt", input: "textarea", value: "You are a strict directory reviewer. Score the tool 0-100 on usefulness, originality and legitimacy. Reject listings with affiliate-only value." },
                    { key: "model", label: "Model", input: "select", options: ["gemini-3-flash", "gemini-3-pro", "gpt-5.2", "claude-4.5"], value: "gemini-3-flash" },
                    { key: "temperature", label: "Temperature", input: "number", value: 0.2 },
                ] },
            { title: "Moderation pipeline", fields: [
                    { key: "modPrompt", label: "Moderation prompt", input: "textarea", value: "Classify content as safe, spam, scam, phishing or harassment. Return confidence and a one-line reason." },
                    { key: "autoAct", label: "Auto-act above 95% confidence", input: "switch", value: true },
                ] },
        ],
    },
    "ai/moderation": {
        title: "AI Moderation Rules", description: "Thresholds that decide automatic enforcement.",
        kind: "settings",
        groups: [
            { title: "Thresholds", fields: [
                    { key: "autoRemove", label: "Auto-remove confidence (%)", input: "number", value: 96 },
                    { key: "autoFlag", label: "Auto-flag confidence (%)", input: "number", value: 72 },
                    { key: "shadowban", label: "Shadow-ban repeat offenders", input: "switch", value: true },
                    { key: "notifyMods", label: "Notify moderators on Critical", input: "switch", value: true },
                ] },
            { title: "Content policies", fields: [
                    { key: "blockLinks", label: "Block unknown shortened links", input: "switch", value: true },
                    { key: "maxPostsMin", label: "Max posts per minute", input: "number", value: 6 },
                    { key: "banned", label: "Banned phrases", input: "textarea", value: "free credits\nbuy upvotes\ncrypto airdrop" },
                ] },
        ],
    },
    "ai/scoring": {
        title: "AI Score Configuration", description: "Weights used to compute the composite AI score.",
        kind: "settings",
        groups: [
            { title: "Weights", description: "Must total roughly 100.", fields: [
                    { key: "wUseful", label: "Usefulness", input: "number", value: 30 },
                    { key: "wOriginal", label: "Originality", input: "number", value: 20 },
                    { key: "wTrust", label: "Trust signals", input: "number", value: 25 },
                    { key: "wUx", label: "UX quality", input: "number", value: 15 },
                    { key: "wCommunity", label: "Community sentiment", input: "number", value: 10 },
                ] },
            { title: "Behaviour", fields: [
                    { key: "minPublish", label: "Minimum score to publish", input: "number", value: 55 },
                    { key: "recompute", label: "Recompute weekly", input: "switch", value: true },
                ] },
        ],
    },
    /* ---------------- API ---------------- */
    "api/dashboard": { title: "API Overview", description: "Traffic, latency and error rates across the public API.", kind: "analytics", archetype: "log", count: 40, charts: ["area", "line", "pie"], metrics: [
            { label: "Requests today", value: "1.42M", delta: 8.9 },
            { label: "p95 latency", value: "184ms", delta: -6.1 },
            { label: "Error rate", value: "0.42%", delta: -0.2 },
            { label: "Active keys", value: "2,118", delta: 4.4 },
        ] },
    "api/plans": { title: "API Plans", description: "Rate limits and quotas per plan.", kind: "table", archetype: "plan", count: 8, createLabel: "New API plan" },
    "api/keys": { title: "API Keys", description: "Issued keys, owners and usage.", kind: "table", archetype: "apikey", count: 48, createLabel: "Create key", filters: STATUS(["Active", "Disabled", "Revoked"]) },
    "api/analytics": { title: "API Analytics", description: "Endpoint usage and consumption trends.", kind: "analytics", archetype: "apikey", count: 24, charts: ["area", "bar", "pie"] },
    "api/failed": { title: "Failed Requests", description: "4xx and 5xx responses with debugging context.", kind: "table", archetype: "log", count: 54, preset: { key: "level", value: "error" } },
    /* ---------------- Billing ---------------- */
    "billing/plans": { title: "Pricing Plans", description: "Subscription products and MRR contribution.", kind: "table", archetype: "plan", count: 6, createLabel: "New plan" },
    "billing/customers": { title: "Customers", description: "Paying accounts and lifetime value.", kind: "table", archetype: "user", count: 66, filters: [{ key: "plan", label: "Plan", options: ["Free", "Pro", "Team", "Enterprise"] }] },
    "billing/payments": { title: "Payments", description: "Invoice history across all customers.", kind: "table", archetype: "payment", count: 80, filters: STATUS(["Paid", "Pending", "Failed", "Refunded"]), metrics: [
            { label: "MRR", value: "$184,220", delta: 7.2 },
            { label: "Collected 30d", value: "$212,904", delta: 5.4 },
            { label: "Failed 30d", value: "$4,180", delta: -12.1 },
            { label: "Churn", value: "2.1%", delta: -0.4 },
        ] },
    "billing/coupons": { title: "Coupons", description: "Discount codes and redemption limits.", kind: "table", archetype: "taxonomy", count: 14, createLabel: "New coupon" },
    "billing/refunds": { title: "Refunds", description: "Refund requests and processed returns.", kind: "table", archetype: "payment", count: 22, preset: { key: "status", value: "Refunded" } },
    /* ---------------- Ads ---------------- */
    "ads/campaigns": { title: "Ad Campaigns", description: "Scheduling, budget and performance.", kind: "table", archetype: "campaign", count: 34, createLabel: "New campaign", filters: STATUS(["Live", "Scheduled", "Paused", "Ended"]) },
    "ads/sponsored": { title: "Sponsored Listings", description: "Promoted tools inside search and category pages.", kind: "table", archetype: "campaign", count: 20, preset: { key: "placement", value: "Search" } },
    "ads/cards": { title: "Homepage Cards", description: "Featured cards rendered on the homepage grid.", kind: "table", archetype: "campaign", count: 16, preset: { key: "placement", value: "Homepage" } },
    "ads/banners": { title: "Banner Manager", description: "Banner creatives, placements and rotation.", kind: "table", archetype: "campaign", count: 18, createLabel: "New banner" },
    "ads/analytics": { title: "Ad Analytics", description: "Impressions, clicks and CTR over time.", kind: "analytics", archetype: "campaign", count: 20, charts: ["area", "bar", "pie"] },
    /* ---------------- Emails ---------------- */
    "emails/campaigns": { title: "Email Campaigns", description: "Bulk and scheduled sends.", kind: "table", archetype: "email", count: 30, createLabel: "New campaign", filters: STATUS(["Sent", "Scheduled", "Draft"]) },
    "emails/templates": { title: "Email Templates", description: "Reusable transactional and marketing templates.", kind: "table", archetype: "email", count: 18, createLabel: "New template" },
    "emails/digest": { title: "Weekly Digest", description: "Automated roundup sent every Tuesday.", kind: "settings", groups: [
            { title: "Schedule", fields: [
                    { key: "enabled", label: "Digest enabled", input: "switch", value: true },
                    { key: "day", label: "Send day", input: "select", options: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], value: "Tuesday" },
                    { key: "hour", label: "Send hour (UTC)", input: "number", value: 9 },
                ] },
            { title: "Content", fields: [
                    { key: "toolCount", label: "Tools per digest", input: "number", value: 12 },
                    { key: "includeAi", label: "Include AI picks", input: "switch", value: true },
                    { key: "intro", label: "Intro copy", input: "textarea", value: "Here are the AI tools worth your attention this week." },
                ] },
        ] },
    "emails/push": { title: "Push Notifications", description: "Web push sends and targeting.", kind: "table", archetype: "email", count: 20, createLabel: "New push" },
    "emails/delivery": { title: "Delivery Reports", description: "Bounces, complaints and deliverability health.", kind: "table", archetype: "log", count: 60, preset: { key: "action", value: "email.sent" } },
    /* ---------------- Reports ---------------- */
    "reports/users": { title: "User Reports", description: "Growth, retention and cohort behaviour.", kind: "analytics", archetype: "user", count: 20, charts: ["area", "line", "pie"] },
    "reports/tools": { title: "Tool Reports", description: "Submission volume and approval performance.", kind: "analytics", archetype: "tool", count: 20, charts: ["area", "bar", "pie"] },
    "reports/community": { title: "Community Reports", description: "Engagement, threads and moderation load.", kind: "analytics", archetype: "post", count: 20, charts: ["line", "bar", "pie"] },
    "reports/revenue": { title: "Revenue Reports", description: "MRR, expansion and churn breakdown.", kind: "analytics", archetype: "payment", count: 20, charts: ["area", "bar", "pie"] },
    "reports/ai": { title: "AI Reports", description: "Verdict accuracy, cost and throughput.", kind: "analytics", archetype: "log", count: 20, charts: ["area", "line", "pie"] },
    "reports/api": { title: "API Reports", description: "Consumption by plan and endpoint.", kind: "analytics", archetype: "apikey", count: 20, charts: ["area", "bar", "pie"] },
    "reports/ads": { title: "Advertisement Reports", description: "Revenue and performance by placement.", kind: "analytics", archetype: "campaign", count: 20, charts: ["area", "bar", "pie"] },
    /* ---------------- Security ---------------- */
    "security/spam": { title: "Spam Detection", description: "Content and accounts flagged by the spam models.", kind: "table", archetype: "alert", count: 46, filters: [{ key: "severity", label: "Severity", options: ["Low", "Medium", "High", "Critical"] }] },
    "security/threats": { title: "Threat Detection", description: "Malware, phishing and malicious URL signals.", kind: "table", archetype: "alert", count: 30, filters: [{ key: "status", label: "Status", options: ["Open", "Investigating", "Resolved", "Ignored"] }] },
    "security/logins": { title: "Suspicious Logins", description: "Impossible travel, credential stuffing and new-device risk.", kind: "table", archetype: "log", count: 50, preset: { key: "action", value: "user.login" } },
    "security/ips": { title: "Blacklisted IPs", description: "Blocked addresses and ranges.", kind: "table", archetype: "taxonomy", count: 20, createLabel: "Block IP" },
    "security/audit": { title: "Audit Logs", description: "Every privileged action taken in the admin panel.", kind: "table", archetype: "log", count: 90 },
    "security/2fa": { title: "Two Factor", description: "Enforcement policy for admins and members.", kind: "settings", groups: [
            { title: "Enforcement", fields: [
                    { key: "adminRequired", label: "Require 2FA for admins", input: "switch", value: true },
                    { key: "modRequired", label: "Require 2FA for moderators", input: "switch", value: true },
                    { key: "memberOptional", label: "Offer 2FA to members", input: "switch", value: true },
                    { key: "method", label: "Default method", input: "select", options: ["TOTP", "Passkey", "SMS"], value: "Passkey" },
                ] },
            { title: "Session policy", fields: [
                    { key: "sessionHours", label: "Session length (hours)", input: "number", value: 12 },
                    { key: "reauth", label: "Re-auth for destructive actions", input: "switch", value: true },
                ] },
        ] },
    "security/backups": { title: "Backups", description: "Snapshot schedule, retention and restores.", kind: "table", archetype: "log", count: 24, preset: { key: "action", value: "backup.completed" }, createLabel: "Run backup" },
    /* ---------------- Platform settings ---------------- */
    "settings/website": { title: "Website Settings", description: "Core identity of the public platform.", kind: "settings", groups: [
            { title: "Identity", fields: [
                    { key: "siteName", label: "Site name", input: "text", value: "Nexus AI Directory" },
                    { key: "tagline", label: "Tagline", input: "text", value: "Find the AI tools that actually ship." },
                    { key: "supportEmail", label: "Support email", input: "text", value: "support@nexusai.io" },
                    { key: "language", label: "Default language", input: "select", options: ["English", "German", "Spanish", "French"], value: "English" },
                ] },
            { title: "Behaviour", fields: [
                    { key: "signups", label: "Allow public signups", input: "switch", value: true },
                    { key: "submissions", label: "Allow tool submissions", input: "switch", value: true },
                    { key: "reviewDays", label: "Review SLA (days)", input: "number", value: 3 },
                ] },
        ] },
    "settings/homepage": { title: "Homepage Settings", description: "What visitors see first.", kind: "settings", groups: [
            { title: "Hero", fields: [
                    { key: "heroTitle", label: "Hero title", input: "text", value: "Every AI tool, ranked by AI." },
                    { key: "heroSub", label: "Hero subtitle", input: "textarea", value: "Independent scores, verified listings and weekly picks." },
                    { key: "ctaLabel", label: "Primary CTA", input: "text", value: "Browse tools" },
                ] },
            { title: "Sections", fields: [
                    { key: "showTrending", label: "Show trending row", input: "switch", value: true },
                    { key: "showNew", label: "Show new arrivals", input: "switch", value: true },
                    { key: "cards", label: "Cards per row", input: "number", value: 4 },
                ] },
        ] },
    "settings/categories": { title: "Category Settings", description: "Directory categories and ordering.", kind: "table", archetype: "taxonomy", count: 18, createLabel: "New category" },
    "settings/tags": { title: "Tag Settings", description: "Global tag vocabulary.", kind: "table", archetype: "taxonomy", count: 24, createLabel: "New tag" },
    "settings/seo": { title: "SEO", description: "Metadata defaults and indexing rules.", kind: "settings", groups: [
            { title: "Defaults", fields: [
                    { key: "metaTitle", label: "Meta title", input: "text", value: "Nexus AI — AI tool directory with AI-generated scores" },
                    { key: "metaDesc", label: "Meta description", input: "textarea", value: "Discover, compare and review 3,900+ AI tools with independent AI scoring." },
                    { key: "canonical", label: "Canonical domain", input: "text", value: "https://nexusai.io" },
                ] },
            { title: "Indexing", fields: [
                    { key: "indexTools", label: "Index tool pages", input: "switch", value: true },
                    { key: "indexProfiles", label: "Index user profiles", input: "switch", value: false },
                    { key: "sitemapFreq", label: "Sitemap frequency", input: "select", options: ["Hourly", "Daily", "Weekly"], value: "Daily" },
                ] },
        ] },
    "settings/social": { title: "Social Links", description: "Profiles shown in the footer and share cards.", kind: "settings", groups: [
            { title: "Profiles", fields: [
                    { key: "x", label: "X / Twitter", input: "text", value: "https://x.com/nexusai" },
                    { key: "linkedin", label: "LinkedIn", input: "text", value: "https://linkedin.com/company/nexusai" },
                    { key: "github", label: "GitHub", input: "text", value: "https://github.com/nexusai" },
                    { key: "youtube", label: "YouTube", input: "text", value: "https://youtube.com/@nexusai" },
                ] },
        ] },
    "settings/ai": { title: "AI Settings", description: "Provider, budget and fallback configuration.", kind: "settings", groups: [
            { title: "Provider", fields: [
                    { key: "provider", label: "Provider", input: "select", options: ["Lovable AI Gateway", "OpenAI", "Anthropic", "Google"], value: "Lovable AI Gateway" },
                    { key: "primaryModel", label: "Primary model", input: "select", options: ["gemini-3-flash", "gemini-3-pro", "gpt-5.2"], value: "gemini-3-flash" },
                    { key: "fallbackModel", label: "Fallback model", input: "select", options: ["gemini-3-flash", "gpt-5.2-mini"], value: "gpt-5.2-mini" },
                ] },
            { title: "Budget", fields: [
                    { key: "dailyBudget", label: "Daily budget (USD)", input: "number", value: 240 },
                    { key: "throttle", label: "Throttle at 80% budget", input: "switch", value: true },
                ] },
        ] },
    "settings/terms": { title: "Terms of Service", description: "Legal copy shown at /terms.", kind: "settings", groups: [
            { title: "Document", fields: [
                    { key: "version", label: "Version", input: "text", value: "4.2" },
                    { key: "body", label: "Content", input: "textarea", value: "By accessing Nexus AI you agree to the following terms..." },
                    { key: "requireAccept", label: "Require re-acceptance on change", input: "switch", value: true },
                ] },
        ] },
    "settings/privacy": { title: "Privacy Policy", description: "Legal copy shown at /privacy.", kind: "settings", groups: [
            { title: "Document", fields: [
                    { key: "version", label: "Version", input: "text", value: "3.8" },
                    { key: "body", label: "Content", input: "textarea", value: "We collect the minimum data required to operate the directory..." },
                    { key: "retention", label: "Log retention (days)", input: "number", value: 90 },
                ] },
        ] },
    "settings/announcement": { title: "Announcement Bar", description: "Site-wide banner message.", kind: "settings", groups: [
            { title: "Banner", fields: [
                    { key: "enabled", label: "Enabled", input: "switch", value: true },
                    { key: "message", label: "Message", input: "text", value: "New: AI verdicts now run on every submission." },
                    { key: "tone", label: "Tone", input: "select", options: ["Info", "Success", "Warning", "Critical"], value: "Info" },
                    { key: "link", label: "Link URL", input: "text", value: "/changelog" },
                ] },
        ] },
    "settings/flags": { title: "Feature Flags", description: "Progressive rollout switches.", kind: "settings", groups: [
            { title: "Rollout", fields: [
                    { key: "aiVerdicts", label: "AI verdicts v2", input: "switch", value: true },
                    { key: "communities", label: "Communities beta", input: "switch", value: true },
                    { key: "apiV2", label: "Public API v2", input: "switch", value: false },
                    { key: "ads", label: "Sponsored listings", input: "switch", value: true },
                    { key: "rollout", label: "Rollout percentage", input: "number", value: 35 },
                ] },
        ] },
    "settings/maintenance": { title: "Maintenance Mode", description: "Take the platform offline for deploys.", kind: "settings", groups: [
            { title: "Mode", fields: [
                    { key: "enabled", label: "Maintenance mode", input: "switch", value: false },
                    { key: "message", label: "Public message", input: "textarea", value: "We're performing scheduled maintenance and will be back shortly." },
                    { key: "allowAdmins", label: "Allow admin access", input: "switch", value: true },
                    { key: "eta", label: "Estimated minutes", input: "number", value: 30 },
                ] },
        ] },
    /* ---------------- Logs ---------------- */
    "logs/user": { title: "User Logs", description: "Account-level activity across the platform.", kind: "table", archetype: "log", count: 90, filters: [{ key: "level", label: "Level", options: ["info", "warning", "error", "critical"] }] },
    "logs/admin": { title: "Admin Logs", description: "Actions performed by staff accounts.", kind: "table", archetype: "log", count: 70 },
    "logs/api": { title: "API Logs", description: "Request-level API telemetry.", kind: "table", archetype: "log", count: 90 },
    "logs/ai": { title: "AI Logs", description: "Model invocations and verdict generation.", kind: "table", archetype: "log", count: 80 },
    "logs/email": { title: "Email Logs", description: "Sends, opens, bounces and complaints.", kind: "table", archetype: "log", count: 70 },
    "logs/payment": { title: "Payment Logs", description: "Payment provider webhooks and results.", kind: "table", archetype: "log", count: 60 },
    "logs/error": { title: "Error Logs", description: "Unhandled exceptions and failed jobs.", kind: "table", archetype: "log", count: 60, preset: { key: "level", value: "error" } },
    "logs/security": { title: "Security Logs", description: "Authentication and access-control events.", kind: "table", archetype: "log", count: 70, preset: { key: "level", value: "warning" } },
};
export function getPage(path) {
    return PAGES[path] ?? null;
}
