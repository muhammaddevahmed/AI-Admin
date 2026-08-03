# AI Nexus Admin

Use this prompt:

AI Admin Panel Generation Prompt

Build a production-quality Admin Dashboard Frontend for my AI platform. This is NOT a UI mockup. Generate a fully functional frontend application with proper routing, reusable components, state management, forms, validation, tables, search, filters, pagination, responsive layouts, notifications, loading states, modals, and realistic mock data.

Tech Stack

React 19

Next.js 15 (App Router)

TypeScript

Tailwind CSS

shadcn/ui

Framer Motion

React Hook Form

Zod Validation

TanStack Table

Recharts

Lucide Icons

React Query

Context API (or Zustand)

Axios

Fully component based architecture

Use clean scalable folder structure suitable for large SaaS applications.

Design System

Use the same design language as the main website.

Font

DM Sans


Color Variables

:root {

  --c-purple:#7B6EFF;
  --c-purple-dim:rgba(123,110,255,.12);
  --c-purple-border:rgba(123,110,255,.30);
  --c-purple-glow:rgba(123,110,255,.18);

  --c-blue:#38BFFF;

  --c-lime:#C7F87A;
  --c-lime-dim:#a4d455;
  --c-lime-bg:rgba(199,248,122,.10);
  --c-lime-border:rgba(199,248,122,.25);

  --c-hot:#FF8C69;
  --c-hot-bg:rgba(255,140,105,.10);
  --c-hot-border:rgba(255,140,105,.25);

  --c-new-bg:rgba(56,191,255,.10);
  --c-new-border:rgba(56,191,255,.25);

  --c-rising:#FFD166;
  --c-rising-bg:rgba(255,209,102,.10);
  --c-rising-border:rgba(255,209,102,.25);

  --bg-base:#0A0B12;
  --bg-surface:#0D0E14;
  --bg-card:#13141F;
  --bg-elevated:#1A1B2A;

  --bg-hover:rgba(123,110,255,.07);
  --bg-hover-strong:rgba(123,110,255,.12);

  --t-primary:#EEEDF8;
  --t-secondary:#8B8BA8;
  --t-muted:#55546A;

  --b-subtle:rgba(255,255,255,.06);
  --b-mid:rgba(255,255,255,.11);
  --b-strong:rgba(255,255,255,.18);

}


Theme should look like modern SaaS products such as Vercel, Linear, Supabase and Stripe while matching my platform branding.

Layout

Create a professional admin layout.

Include

Fixed collapsible sidebar

Sticky top navbar

Search bar

Notification center

AI Alerts bell

User profile dropdown

Breadcrumbs

Dark mode only

Responsive mobile drawer

Tablet layout

Desktop layout

Large monitor layout

Sidebar Navigation

Create routing for every page.

Dashboard

Users
    All Users
    Roles
    Suspended
    Subscriptions

Tools
    All Tools
    Pending Review
    Approved
    Rejected
    Featured
    Categories
    Tags

Community
    Discussions
    Comments
    Reports
    Communities
    Moderators

AI Management
    AI Dashboard
    AI Verdicts
    AI Logs
    AI Prompt Config
    AI Moderation
    AI Score Configuration

API Management
    API Dashboard
    Plans
    Keys
    Analytics
    Failed Requests

Subscriptions & Billing
    Plans
    Customers
    Payments
    Coupons
    Refunds

Advertisements
    Campaigns
    Sponsored Listings
    Homepage Cards
    Banner Manager
    Analytics

Emails & Notifications
    Email Campaigns
    Templates
    Weekly Digest
    Push Notifications
    Delivery Reports

Reports
    Users
    Tools
    Community
    Revenue
    AI
    API
    Advertisements

Security
    Spam Detection
    Threat Detection
    Suspicious Logins
    Blacklisted IPs
    Audit Logs
    Two Factor
    Backups

Platform Settings
    Website
    Homepage
    Categories
    Tags
    SEO
    Social Links
    AI Settings
    Terms
    Privacy
    Announcement Bar
    Feature Flags
    Maintenance Mode

Logs
    User Logs
    Admin Logs
    API Logs
    AI Logs
    Email Logs
    Payment Logs
    Error Logs
    Security Logs


Every menu should expand and collapse properly.

Dashboard

Design a modern analytics dashboard.

Include

Total Users

Active Users

New Users

Total AI Tools

Pending Reviews

Approved

Rejected

Community Posts

AI Requests Today

API Requests

Monthly Revenue

Active Subscriptions

Ad Revenue

Platform Health

Include

Charts

Line Charts

Area Charts

Pie Charts

Heatmaps

World Map

Latest Activities

Recent Registrations

Recent Tool Submission

AI Alerts

Security Alerts

Every Page Must Be Functional

Do NOT generate placeholder pages.

Every page must include realistic content.

Every page should contain

Working tables

Search

Filters

Sorting

Pagination

Forms

Validation

Create

Edit

Delete

View

Details page

Status badges

Loading states

Empty states

Confirmation dialogs

Toast notifications

Success states

Error states

Every button should work using frontend state and mock API.

User Management

Generate realistic user data.

Working features

Search

Filters

Pagination

Edit

Delete

Suspend

Ban

Verify

Reset Password

Warning

Subscription Management

Login History

Activity Timeline

Tool Management

Working frontend for

Submit Tool

Edit Tool

Delete

Approve

Reject

Feature Tool

Categories

Tags

AI Score

AI Verdict

Submission Timeline

Community

Working frontend for

Discussions

Comments

Spam Reports

Restore Comments

Lock Threads

Pin

Feature

Moderator Management

Community Management

AI Management

Create an advanced AI Control Center.

Include

AI Activity

AI Verdict Logs

AI Prompt Configuration

AI Moderation Rules

AI Weight Configuration

AI Confidence Score

AI Response History

AI Regeneration

AI Quality Metrics

AI Spam Intelligence (Very Important)

Create a dedicated AI Security Center.

Simulate AI continuously monitoring the platform.

Detect

Spam Accounts

Fake Reviews

AI Generated Spam

Duplicate Content

Malicious URLs

Scam Links

Phishing

Mass Posting

Vote Manipulation

Fake Upvotes

Fake Comments

Suspicious API Usage

Bot Activity

Rapid Account Creation

Multiple Accounts from Same IP

Abnormal Login Patterns

When suspicious activity is detected

Generate live notifications.

Example

🔴 High Risk Alert

User:
johnsmith98

Reason:
Posted 145 comments in 3 minutes.

Confidence:
98%

Recommended Action

Suspend

Ban

Ignore

Investigate

Include AI Risk Score

0-100

Include AI Confidence %

Include Severity

Low

Medium

High

Critical

Display alerts on

Dashboard

Notification Bell

Security Center

AI Dashboard

API Management

Include

Plans

Keys

Usage

Limits

Failed Requests

Analytics

Charts

Regenerate Keys

Disable Keys

Billing

Working frontend

Pricing Plans

Coupons

Refunds

Active Subscriptions

Payment History

Revenue Dashboard

Advertisements

Working frontend

Campaign Manager

Banner Manager

Homepage Cards

Sponsored Listings

Schedule Campaigns

CTR

Impressions

Click Analytics

Emails

Working frontend

Rich Email Editor

Templates

Weekly Digest

Bulk Email

Scheduled Email

Delivery Reports

Reports

Generate charts for

Revenue

Users

AI

Community

API

Ads

Tool Performance

Allow exporting

CSV

PDF

Security

Working frontend

Spam Detection

Malware Detection

Phishing Detection

Audit Logs

Suspicious Login Detection

IP Blacklist

Two Factor Settings

Rate Limiter

Backup Manager

Restore Backup

Platform Settings

Working forms for

Website

Homepage

Categories

Tags

SEO

AI Configuration

Social Links

Terms

Privacy

Announcement Banner

Feature Flags

Maintenance Mode

All settings should save to frontend state.

Logs

Generate realistic logs.

Include

User Logs

Admin Logs

Payment Logs

API Logs

AI Logs

Email Logs

Error Logs

Security Logs

Support

Search

Filters

Export

Timeline View

Responsiveness

Everything must work perfectly on

Mobile

Tablet

Laptop

Desktop

Ultrawide

Sidebar becomes drawer on mobile.

Tables become responsive.

Cards rearrange automatically.

UI Quality

Create an enterprise-level admin dashboard with polished micro-interactions.

Include

Skeleton loading

Hover effects

Glass morphism accents

Smooth animations

Keyboard shortcuts

Accessible components

Beautiful charts

Modern tables

Responsive grids

Professional spacing

Premium SaaS aesthetics

Code Quality

Generate clean, modular, reusable production-ready code.

Do not use placeholder pages or dummy "Coming Soon" screens.

Every route must contain meaningful, interactive content.

Every action should update the frontend state using a mock API service so the entire frontend behaves like a real application before backend integration.

The final result should feel like a complete enterprise SaaS admin panel similar in quality to Stripe Dashboard, Vercel Dashboard, Supabase Studio, or Linear Admin, while following my platform's branding and design system exactly.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://ai-command-center-94.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/7c4f4fc4-dd90-414a-85d2-0ec05312888a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
