import { Header } from "@/widgets/Header/header";
import { BrowserRouter } from "react-router-dom";
import "./App.css";

function App() {
	return (
		<BrowserRouter>
			<Header />
		</BrowserRouter>
	);
}

export default App;
