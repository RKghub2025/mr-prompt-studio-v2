import { Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import SkeletonCard from "../components/ui/SkeletonCard";

const DashboardPage = lazy(() => import("../features/dashboard/pages/DashboardPage"));
const LearningHub = lazy(() => import("../features/learning/pages/LearningHub"));
const PromptStudio = lazy(() => import("../features/studio/pages/PromptStudio"));
const PromptLibrary = lazy(() => import("../features/library/pages/PromptLibrary"));
const BestPractices = lazy(() => import("../features/best-practices/pages/BestPractices"));
const SettingsPage = lazy(() => import("../features/settings/pages/SettingsPage"));
const AITestPage = lazy(() => import("../features/ai/pages/AITestPage"));

function RouteSkeleton() {
  return (
    <div className="p-6">
      <SkeletonCard lines={4} />
    </div>
  );
}

export default function AppRoutes() {
  return (
    <DashboardLayout>
      <Routes>

        {/* Dashboard */}
        <Route path="/" element={<Suspense fallback={<RouteSkeleton />}><DashboardPage /></Suspense>} />

        {/* Learning Hub */}
        <Route path="/learning" element={<Suspense fallback={<RouteSkeleton />}><LearningHub /></Suspense>} />

        {/* AI Studio */}
        <Route path="/studio" element={<Suspense fallback={<RouteSkeleton />}><PromptStudio /></Suspense>} />

        {/* Prompt Library */}
        <Route path="/library" element={<Suspense fallback={<RouteSkeleton />}><PromptLibrary /></Suspense>} />

        {/* Best Practices */}
        <Route path="/best-practices" element={<Suspense fallback={<RouteSkeleton />}><BestPractices /></Suspense>} />

        {/* Settings */}
        <Route path="/settings" element={<Suspense fallback={<RouteSkeleton />}><SettingsPage /></Suspense>} />

        {/* Temporary AI Test */}
        <Route path="/ai-test" element={<Suspense fallback={<RouteSkeleton />}><AITestPage /></Suspense>} />

        {/* Fallback */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </DashboardLayout>
  );
}