import { Header } from "@/widgets/Header/header";
import { Outlet } from "react-router-dom";

export function BaseLayout() {
	return (
		<div className="min-h-screen mx-4">
			<Header />
			<main className="container mx-auto">
				<Outlet />
			</main>
		</div>
	);
}
