import React, { Suspense, lazy } from "react";

const AppRouter = lazy(() => import("./routes/AppRoutes.js"));

export default function App() {
  return (
    <Suspense fallback={<div />}>
      <AppRouter />
    </Suspense>
  );
}
