import { Routes, Route, Navigate } from "react-router-dom";
import BMWM4Experience from "./demos/bmw-m4-experience.jsx";
import FitnessAcademy from "./demos/fitness-academy.jsx";
import ModernRestaurant from "./demos/modern-restaurant.jsx";
import SaaSStartup from "./demos/saas-startup.jsx";

export default function DemoRoutes() {
	return (
		<Routes>
			<Route path="/demos/bmw-m4" element={<BMWM4Experience />} />
			<Route path="/demos/fitness" element={<FitnessAcademy />} />
			<Route path="/demos/restaurant" element={<ModernRestaurant />} />
			<Route path="/demos/saas" element={<SaaSStartup />} />
			<Route path="*" element={<Navigate to="/" replace />} />
		</Routes>
	);
}
