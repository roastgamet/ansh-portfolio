import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

const BMWM4Experience = lazy(() => import("./demos/bmw-m4-experience.jsx"));
const FitnessAcademy = lazy(() => import("./demos/fitness-academy.jsx"));
const ModernRestaurant = lazy(() => import("./demos/modern-restaurant.jsx"));
const SaaSStartup = lazy(() => import("./demos/saas-startup.jsx"));

function DemoRouteFallback() {
	return <main className="flex min-h-screen items-center justify-center bg-bg text-sm text-text-muted">Loading demo...</main>;
}

export default function DemoRoutes() {
	return (
		<Suspense fallback={<DemoRouteFallback />}>
			<Routes>
				<Route path="/demos/bmw-m4" element={<BMWM4Experience />} />
				<Route path="/demos/fitness" element={<FitnessAcademy />} />
				<Route path="/demos/restaurant" element={<ModernRestaurant />} />
				<Route path="/demos/saas" element={<SaaSStartup />} />
				<Route path="*" element={<Navigate to="/" replace />} />
			</Routes>
		</Suspense>
	);
}
