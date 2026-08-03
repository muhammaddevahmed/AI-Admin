import React from "react";
import { useLocation, Navigate } from "react-router-dom";
import AdminLayout from "../components/admin/layout.js";
import { PAGES } from "../lib/admin/pages.js";
import { ResourcePage } from "../components/admin/pages.js";

export default function DynamicPage() {
  const loc = useLocation();
  const path = loc.pathname.replace(/^\//, "");
  if (!path) return <Navigate to="/" replace />;

  const spec = PAGES[path];
  if (!spec) return <Navigate to="/404" replace />;

  return (
    <AdminLayout>
      <ResourcePage path={path} spec={spec} />
    </AdminLayout>
  );
}
