/* Deterministic mock data layer — behaves like a real API (latency, mutations). */
/* ---------- seeded RNG so SSR and client render identically ---------- */
function rng(seed) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) {
        h ^= seed.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return () => {
        h ^= h << 13;
        h ^= h >>> 17;
        h ^= h << 5;
        return ((h >>> 0) % 100000) / 100000;
    };
}
const FIRST = ["Ava", "Liam", "Noah", "Mia", "Ethan", "Zara", "Kai", "Ivy", "Leo", "Nina", "Omar", "Sara", "Jonas", "Priya", "Diego", "Elena", "Ruben", "Maya", "Theo", "Anika", "Marcus", "Lucia", "Hugo", "Freya"];
const LAST = ["Fischer", "Novak", "Okafor", "Lindqvist", "Moreau", "Delgado", "Yamada", "Kowalski", "Brennan", "Rossi", "Haddad", "Silva", "Petrov", "Nakamura", "Bauer", "Costa"];
const COUNTRIES = ["United States", "Germany", "India", "Brazil", "United Kingdom", "Japan", "Canada", "France", "Nigeria", "Australia", "Poland", "Singapore"];
const CATEGORIES = ["Writing", "Image Generation", "Code Assistant", "Video", "Voice & Audio", "Productivity", "Marketing", "Research", "Agents", "Data & Analytics"];
const TOOLS = ["Lumen AI", "Copyforge", "PixelMint", "Scriptly", "VoxCraft", "Nebula Chat", "Deckbot", "Synthwave", "Draftly", "Autopilot AI", "Clarity Docs", "Renderly", "Mindscope", "Tokenwise", "Echobase", "Prompta", "Vectorly", "Quillbot Pro", "Loomly AI", "Beacon Agents"];
const COMMUNITIES = ["Prompt Engineering", "AI Founders", "Image Models", "Agents & Automation", "LLM Ops", "Beginners Hub"];
const THREADS = ["Best open-source model for RAG in 2026?", "GPT-5.2 vs Claude for code review", "How do you evaluate agent reliability?", "Sharing my prompt library (400+ prompts)", "Anyone else seeing rate-limit spikes?", "Cheapest way to run inference at scale", "Show HN: I built an AI changelog writer", "Fine-tuning vs prompting — real numbers"];
const ALERT_TYPES = ["Mass Posting", "Fake Upvotes", "AI Generated Spam", "Duplicate Content", "Malicious URL", "Phishing Attempt", "Scam Link", "Bot Activity", "Rapid Account Creation", "Multiple Accounts / Same IP", "Abnormal Login Pattern", "Suspicious API Usage", "Vote Manipulation", "Fake Review", "Fake Comments", "Spam Account"];
const ACTIONS = ["user.login", "user.signup", "tool.submitted", "tool.approved", "comment.created", "comment.removed", "payment.succeeded", "payment.failed", "api.key.rotated", "ai.verdict.generated", "email.sent", "settings.updated", "security.ip.blocked", "backup.completed"];
const LEVELS = ["info", "warning", "error", "critical"];
function pick(r, arr) {
    return arr[Math.floor(r() * arr.length) % arr.length];
}
function int(r, min, max) {
    return Math.floor(min + r() * (max - min + 1));
}
function dateStr(r, maxDaysAgo = 240) {
    const d = new Date(Date.UTC(2026, 6, 30));
    d.setUTCDate(d.getUTCDate() - int(r, 0, maxDaysAgo));
    d.setUTCHours(int(r, 0, 23), int(r, 0, 59), 0, 0);
    return d.toISOString();
}
/* ---------- column definitions ---------- */
export const COLUMNS = {
    user: [
        { key: "name", label: "User", type: "user" },
        { key: "role", label: "Role", type: "badge", hideBelow: "md" },
        { key: "plan", label: "Plan", type: "badge", hideBelow: "lg" },
        { key: "status", label: "Status", type: "badge" },
        { key: "tools", label: "Tools", type: "number", hideBelow: "lg" },
        { key: "country", label: "Country", type: "text", hideBelow: "lg" },
        { key: "joined", label: "Joined", type: "date", hideBelow: "md" },
    ],
    role: [
        { key: "name", label: "Role", type: "text" },
        { key: "scope", label: "Scope", type: "badge" },
        { key: "members", label: "Members", type: "number" },
        { key: "permissions", label: "Permissions", type: "text", hideBelow: "md" },
        { key: "status", label: "Status", type: "badge" },
    ],
    tool: [
        { key: "name", label: "Tool", type: "user" },
        { key: "category", label: "Category", type: "text", hideBelow: "md" },
        { key: "submittedBy", label: "Submitted by", type: "text", hideBelow: "lg" },
        { key: "aiScore", label: "AI Score", type: "score" },
        { key: "verdict", label: "AI Verdict", type: "badge", hideBelow: "lg" },
        { key: "status", label: "Status", type: "badge" },
        { key: "views", label: "Views", type: "number", hideBelow: "lg" },
        { key: "submitted", label: "Submitted", type: "date", hideBelow: "md" },
    ],
    post: [
        { key: "title", label: "Discussion", type: "text" },
        { key: "community", label: "Community", type: "badge", hideBelow: "md" },
        { key: "author", label: "Author", type: "text", hideBelow: "lg" },
        { key: "replies", label: "Replies", type: "number", hideBelow: "md" },
        { key: "upvotes", label: "Upvotes", type: "number", hideBelow: "lg" },
        { key: "status", label: "Status", type: "badge" },
        { key: "created", label: "Created", type: "date", hideBelow: "lg" },
    ],
    comment: [
        { key: "content", label: "Comment", type: "text" },
        { key: "author", label: "Author", type: "text", hideBelow: "md" },
        { key: "thread", label: "Thread", type: "text", hideBelow: "lg" },
        { key: "flags", label: "Flags", type: "number", hideBelow: "md" },
        { key: "status", label: "Status", type: "badge" },
        { key: "created", label: "Created", type: "date", hideBelow: "lg" },
    ],
    alert: [
        { key: "type", label: "Signal", type: "text" },
        { key: "subject", label: "Subject", type: "mono", hideBelow: "md" },
        { key: "risk", label: "Risk", type: "score" },
        { key: "confidence", label: "Confidence", type: "percent", hideBelow: "lg" },
        { key: "severity", label: "Severity", type: "badge" },
        { key: "status", label: "Status", type: "badge", hideBelow: "md" },
        { key: "detected", label: "Detected", type: "date", hideBelow: "lg" },
    ],
    log: [
        { key: "timestamp", label: "Time", type: "date" },
        { key: "level", label: "Level", type: "badge" },
        { key: "action", label: "Event", type: "mono" },
        { key: "actor", label: "Actor", type: "text", hideBelow: "md" },
        { key: "ip", label: "IP", type: "mono", hideBelow: "lg" },
        { key: "message", label: "Message", type: "text", hideBelow: "lg" },
    ],
    apikey: [
        { key: "name", label: "Key name", type: "text" },
        { key: "token", label: "Token", type: "mono", hideBelow: "md" },
        { key: "owner", label: "Owner", type: "text", hideBelow: "lg" },
        { key: "plan", label: "Plan", type: "badge", hideBelow: "md" },
        { key: "requests", label: "Requests / 30d", type: "number" },
        { key: "status", label: "Status", type: "badge" },
    ],
    plan: [
        { key: "name", label: "Plan", type: "text" },
        { key: "price", label: "Price", type: "money" },
        { key: "interval", label: "Interval", type: "badge", hideBelow: "md" },
        { key: "subscribers", label: "Subscribers", type: "number" },
        { key: "mrr", label: "MRR", type: "money", hideBelow: "md" },
        { key: "status", label: "Status", type: "badge" },
    ],
    payment: [
        { key: "invoice", label: "Invoice", type: "mono" },
        { key: "customer", label: "Customer", type: "text" },
        { key: "amount", label: "Amount", type: "money" },
        { key: "method", label: "Method", type: "badge", hideBelow: "md" },
        { key: "status", label: "Status", type: "badge" },
        { key: "date", label: "Date", type: "date", hideBelow: "lg" },
    ],
    campaign: [
        { key: "name", label: "Campaign", type: "text" },
        { key: "placement", label: "Placement", type: "badge", hideBelow: "md" },
        { key: "impressions", label: "Impressions", type: "number", hideBelow: "md" },
        { key: "clicks", label: "Clicks", type: "number", hideBelow: "lg" },
        { key: "ctr", label: "CTR", type: "percent" },
        { key: "spend", label: "Spend", type: "money", hideBelow: "lg" },
        { key: "status", label: "Status", type: "badge" },
    ],
    email: [
        { key: "name", label: "Campaign", type: "text" },
        { key: "audience", label: "Audience", type: "badge", hideBelow: "md" },
        { key: "sent", label: "Sent", type: "number" },
        { key: "openRate", label: "Open rate", type: "percent", hideBelow: "md" },
        { key: "clickRate", label: "Click rate", type: "percent", hideBelow: "lg" },
        { key: "status", label: "Status", type: "badge" },
        { key: "date", label: "Date", type: "date", hideBelow: "lg" },
    ],
    taxonomy: [
        { key: "name", label: "Name", type: "text" },
        { key: "slug", label: "Slug", type: "mono", hideBelow: "md" },
        { key: "items", label: "Items", type: "number" },
        { key: "trend", label: "30d trend", type: "percent", hideBelow: "md" },
        { key: "status", label: "Status", type: "badge" },
    ],
};
export const FIELDS = {
    user: [
        { key: "name", label: "Full name", input: "text", required: true },
        { key: "email", label: "Email", input: "text", required: true },
        { key: "role", label: "Role", input: "select", options: ["Admin", "Moderator", "Creator", "Member"] },
        { key: "plan", label: "Plan", input: "select", options: ["Free", "Pro", "Team", "Enterprise"] },
        { key: "status", label: "Status", input: "select", options: ["Active", "Pending", "Suspended", "Banned"] },
        { key: "country", label: "Country", input: "text" },
    ],
    role: [
        { key: "name", label: "Role name", input: "text", required: true },
        { key: "scope", label: "Scope", input: "select", options: ["Global", "Community", "Support"] },
        { key: "permissions", label: "Permissions", input: "textarea" },
        { key: "status", label: "Status", input: "select", options: ["Active", "Draft"] },
    ],
    tool: [
        { key: "name", label: "Tool name", input: "text", required: true },
        { key: "category", label: "Category", input: "select", options: CATEGORIES },
        { key: "submittedBy", label: "Submitted by", input: "text" },
        { key: "aiScore", label: "AI score", input: "number" },
        { key: "status", label: "Status", input: "select", options: ["Approved", "Pending", "Rejected", "Featured"] },
        { key: "description", label: "Description", input: "textarea" },
    ],
    post: [
        { key: "title", label: "Title", input: "text", required: true },
        { key: "community", label: "Community", input: "select", options: COMMUNITIES },
        { key: "author", label: "Author", input: "text" },
        { key: "status", label: "Status", input: "select", options: ["Open", "Locked", "Pinned", "Removed"] },
    ],
    comment: [
        { key: "content", label: "Content", input: "textarea", required: true },
        { key: "author", label: "Author", input: "text" },
        { key: "status", label: "Status", input: "select", options: ["Visible", "Flagged", "Removed"] },
    ],
    alert: [
        { key: "type", label: "Signal", input: "text", required: true },
        { key: "subject", label: "Subject", input: "text" },
        { key: "severity", label: "Severity", input: "select", options: ["Low", "Medium", "High", "Critical"] },
        { key: "status", label: "Status", input: "select", options: ["Open", "Investigating", "Resolved", "Ignored"] },
    ],
    log: [
        { key: "action", label: "Event", input: "text", required: true },
        { key: "actor", label: "Actor", input: "text" },
        { key: "level", label: "Level", input: "select", options: LEVELS },
        { key: "message", label: "Message", input: "textarea" },
    ],
    apikey: [
        { key: "name", label: "Key name", input: "text", required: true },
        { key: "owner", label: "Owner", input: "text" },
        { key: "plan", label: "Plan", input: "select", options: ["Free", "Starter", "Scale", "Enterprise"] },
        { key: "status", label: "Status", input: "select", options: ["Active", "Disabled", "Revoked"] },
    ],
    plan: [
        { key: "name", label: "Plan name", input: "text", required: true },
        { key: "price", label: "Price (USD)", input: "number", required: true },
        { key: "interval", label: "Interval", input: "select", options: ["Monthly", "Yearly"] },
        { key: "status", label: "Status", input: "select", options: ["Active", "Archived"] },
    ],
    payment: [
        { key: "customer", label: "Customer", input: "text", required: true },
        { key: "amount", label: "Amount (USD)", input: "number", required: true },
        { key: "method", label: "Method", input: "select", options: ["Card", "PayPal", "SEPA", "Wire"] },
        { key: "status", label: "Status", input: "select", options: ["Paid", "Pending", "Failed", "Refunded"] },
    ],
    campaign: [
        { key: "name", label: "Campaign name", input: "text", required: true },
        { key: "placement", label: "Placement", input: "select", options: ["Homepage", "Sidebar", "Newsletter", "Tool Page", "Search"] },
        { key: "spend", label: "Budget (USD)", input: "number" },
        { key: "status", label: "Status", input: "select", options: ["Live", "Scheduled", "Paused", "Ended"] },
    ],
    email: [
        { key: "name", label: "Campaign name", input: "text", required: true },
        { key: "subject", label: "Subject line", input: "text", required: true },
        { key: "audience", label: "Audience", input: "select", options: ["All users", "Pro", "Creators", "Inactive 30d", "Newsletter"] },
        { key: "status", label: "Status", input: "select", options: ["Draft", "Scheduled", "Sent"] },
        { key: "body", label: "Body", input: "textarea" },
    ],
    taxonomy: [
        { key: "name", label: "Name", input: "text", required: true },
        { key: "slug", label: "Slug", input: "text", required: true },
        { key: "status", label: "Status", input: "select", options: ["Active", "Hidden"] },
    ],
};
/* ---------- row factories ---------- */
export function generate(archetype, seed, count) {
    const r = rng(seed);
    const rows = [];
    for (let i = 0; i < count; i++) {
        const name = `${pick(r, FIRST)} ${pick(r, LAST)}`;
        const handle = name.toLowerCase().replace(/[^a-z]/g, "") + int(r, 12, 99);
        const id = `${archetype}_${seed.replace(/\W/g, "")}_${i}`;
        switch (archetype) {
            case "user":
                rows.push({
                    id,
                    name,
                    email: `${handle}@${pick(r, ["gmail.com", "proton.me", "outlook.com", "acme.io", "hey.com"])}`,
                    handle,
                    role: pick(r, ["Member", "Member", "Creator", "Moderator", "Admin"]),
                    plan: pick(r, ["Free", "Free", "Pro", "Team", "Enterprise"]),
                    status: pick(r, ["Active", "Active", "Active", "Pending", "Suspended", "Banned"]),
                    tools: int(r, 0, 24),
                    country: pick(r, COUNTRIES),
                    joined: dateStr(r, 700),
                    lastActive: dateStr(r, 20),
                });
                break;
            case "role":
                rows.push({
                    id,
                    name: pick(r, ["Super Admin", "Platform Admin", "Content Moderator", "Support Agent", "Billing Manager", "Community Lead", "Read-only Analyst"]) + ` ${i + 1}`,
                    scope: pick(r, ["Global", "Community", "Support"]),
                    members: int(r, 1, 42),
                    permissions: `${int(r, 4, 28)} permissions`,
                    status: pick(r, ["Active", "Active", "Draft"]),
                });
                break;
            case "tool":
                rows.push({
                    id,
                    name: `${pick(r, TOOLS)} ${int(r, 1, 9)}`,
                    category: pick(r, CATEGORIES),
                    submittedBy: name,
                    aiScore: int(r, 28, 99),
                    verdict: pick(r, ["Legitimate", "Legitimate", "Needs review", "Low quality", "Likely spam"]),
                    status: pick(r, ["Approved", "Approved", "Pending", "Rejected", "Featured"]),
                    views: int(r, 120, 98000),
                    submitted: dateStr(r, 180),
                    description: "AI-native workflow tool with team collaboration and API access.",
                });
                break;
            case "post":
                rows.push({
                    id,
                    title: pick(r, THREADS),
                    community: pick(r, COMMUNITIES),
                    author: name,
                    replies: int(r, 0, 210),
                    upvotes: int(r, 0, 1400),
                    status: pick(r, ["Open", "Open", "Open", "Pinned", "Locked", "Removed"]),
                    created: dateStr(r, 90),
                });
                break;
            case "comment":
                rows.push({
                    id,
                    content: pick(r, [
                        "This saved me about 6 hours a week, honestly worth it.",
                        "Check out this deal >> bit.ly/free-credits-now",
                        "Has anyone benchmarked latency on the EU region?",
                        "Great writeup — the eval section is the useful part.",
                        "Buy 5000 upvotes cheap, DM me",
                        "The pricing page contradicts the docs, which is right?",
                    ]),
                    author: name,
                    thread: pick(r, THREADS),
                    flags: int(r, 0, 9),
                    status: pick(r, ["Visible", "Visible", "Flagged", "Removed"]),
                    created: dateStr(r, 40),
                });
                break;
            case "alert":
                rows.push({
                    id,
                    type: pick(r, ALERT_TYPES),
                    subject: handle,
                    reason: pick(r, [
                        `Posted ${int(r, 60, 190)} comments in ${int(r, 2, 9)} minutes.`,
                        `${int(r, 12, 60)} accounts created from IP 45.${int(r, 10, 250)}.12.${int(r, 2, 250)}.`,
                        `Submitted ${int(r, 3, 14)} near-duplicate tool listings.`,
                        `Outbound link flagged by 3 threat feeds.`,
                        `${int(r, 200, 900)} upvotes from accounts younger than 24h.`,
                        `API key exceeded burst limit ${int(r, 4, 40)}x in 10 minutes.`,
                    ]),
                    risk: int(r, 42, 99),
                    confidence: int(r, 62, 99),
                    severity: pick(r, ["Low", "Medium", "High", "High", "Critical"]),
                    status: pick(r, ["Open", "Open", "Investigating", "Resolved", "Ignored"]),
                    detected: dateStr(r, 6),
                });
                break;
            case "log":
                rows.push({
                    id,
                    timestamp: dateStr(r, 14),
                    level: pick(r, ["info", "info", "info", "warning", "error", "critical"]),
                    action: pick(r, ACTIONS),
                    actor: r() > 0.2 ? handle : "system",
                    ip: `${int(r, 12, 220)}.${int(r, 0, 255)}.${int(r, 0, 255)}.${int(r, 1, 254)}`,
                    message: pick(r, [
                        "Request completed in 214ms",
                        "Retry scheduled after upstream timeout",
                        "Signature verified, payload accepted",
                        "Rate limit threshold reached for key sk_live_***",
                        "Verdict generated with confidence 0.94",
                        "Delivery bounced: mailbox full",
                    ]),
                });
                break;
            case "apikey":
                rows.push({
                    id,
                    name: `${pick(r, ["prod", "staging", "internal", "partner", "mobile"])}-${handle.slice(0, 6)}`,
                    token: `sk_live_${handle.slice(0, 4)}••••${int(r, 1000, 9999)}`,
                    owner: name,
                    plan: pick(r, ["Free", "Starter", "Scale", "Enterprise"]),
                    requests: int(r, 400, 1400000),
                    status: pick(r, ["Active", "Active", "Active", "Disabled", "Revoked"]),
                });
                break;
            case "plan": {
                const price = pick(r, [0, 19, 49, 99, 249, 499]);
                const subs = int(r, 40, 9000);
                rows.push({
                    id,
                    name: pick(r, ["Free", "Starter", "Pro", "Team", "Business", "Enterprise"]) + (i > 5 ? ` ${i}` : ""),
                    price,
                    interval: pick(r, ["Monthly", "Yearly"]),
                    subscribers: subs,
                    mrr: price * subs,
                    status: pick(r, ["Active", "Active", "Archived"]),
                });
                break;
            }
            case "payment":
                rows.push({
                    id,
                    invoice: `INV-2026-${String(int(r, 1000, 9999))}`,
                    customer: name,
                    amount: pick(r, [19, 49, 99, 249, 499, 1188]),
                    method: pick(r, ["Card", "Card", "PayPal", "SEPA", "Wire"]),
                    status: pick(r, ["Paid", "Paid", "Paid", "Pending", "Failed", "Refunded"]),
                    date: dateStr(r, 120),
                });
                break;
            case "campaign": {
                const impressions = int(r, 4000, 900000);
                const clicks = int(r, 60, Math.max(80, Math.floor(impressions / 22)));
                rows.push({
                    id,
                    name: `${pick(r, ["Launch", "Retarget", "Q3 Growth", "Creator Push", "Black Friday", "Newsletter Takeover"])} ${int(r, 1, 30)}`,
                    placement: pick(r, ["Homepage", "Sidebar", "Newsletter", "Tool Page", "Search"]),
                    impressions,
                    clicks,
                    ctr: Math.round((clicks / impressions) * 1000) / 10,
                    spend: int(r, 200, 24000),
                    status: pick(r, ["Live", "Live", "Scheduled", "Paused", "Ended"]),
                    ends: dateStr(r, 30),
                });
                break;
            }
            case "email":
                rows.push({
                    id,
                    name: `${pick(r, ["Weekly Digest", "Product Update", "Winback", "Onboarding Drip", "Feature Launch"])} #${int(r, 10, 99)}`,
                    subject: pick(r, ["The 12 AI tools everyone shipped this week", "Your weekly AI roundup", "New: AI verdicts on every tool", "We missed you — here's what changed"]),
                    audience: pick(r, ["All users", "Pro", "Creators", "Inactive 30d", "Newsletter"]),
                    sent: int(r, 900, 240000),
                    openRate: int(r, 18, 68),
                    clickRate: int(r, 2, 22),
                    status: pick(r, ["Sent", "Sent", "Scheduled", "Draft"]),
                    date: dateStr(r, 120),
                    body: "Hi {{first_name}}, here is what happened on the platform this week.",
                });
                break;
            case "taxonomy": {
                const label = pick(r, [...CATEGORIES, "Open Source", "No-code", "Chatbots", "Design", "SEO", "Finance", "Education"]);
                rows.push({
                    id,
                    name: label,
                    slug: label.toLowerCase().replace(/[^a-z]+/g, "-"),
                    items: int(r, 3, 480),
                    trend: int(r, -22, 64),
                    status: pick(r, ["Active", "Active", "Hidden"]),
                });
                break;
            }
        }
    }
    return rows;
}
/* ---------- chart series ---------- */
export function series(seed, points, min, max, keys) {
    const r = rng(seed);
    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return Array.from({ length: points }, (_, i) => {
        const row = {
            label: points <= 12 ? labels[i % 12] : `${i + 1}`,
        };
        keys.forEach((k, ki) => {
            row[k] = int(r, min, max) + ki * Math.floor(min / 2) + i * Math.floor(max / (points * 3));
        });
        return row;
    });
}
export function heat(seed) {
    const r = rng(seed);
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((d) => ({
        day: d,
        cells: Array.from({ length: 24 }, () => int(r, 0, 100)),
    }));
}
export function geo(seed) {
    const r = rng(seed);
    return COUNTRIES.slice(0, 8)
        .map((c) => ({ country: c, users: int(r, 1200, 48000) }))
        .sort((a, b) => b.users - a.users);
}
/* ---------- fake latency ---------- */
export const wait = (ms = 420) => new Promise((res) => setTimeout(res, ms));
