import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Temporary bridge: re-use existing route files during migration.
// We'll incrementally replace TanStack router with React Router v7 routes.
import Root from "../routes/__root.js";
import Home from "../routes/index.js";
import NotFound from "../pages/NotFound.js";
import DynamicPage from "./DynamicPage.js";
import { PAGES } from "../lib/admin/pages.js";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Root />}>
        <Route index element={<Home />} />
        <Route path="404" element={<NotFound />} />
        {Object.keys(PAGES).map((path) => (
          <Route key={path} path={path} element={<DynamicPage />} />
        ))}
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  );
}
