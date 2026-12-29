import "@/app/styles/app.css";
import { CartFlyout } from "@/widgets/cart-flyout";
import { Header } from "@/widgets/header";
import { Nav } from "@/widgets/navigation";
import { Outlet } from "react-router-dom";

export function App() {
  return (
    <div className="app">
      <Header />
      <Nav />
      <main className="main">
        <Outlet />
      </main>
      <CartFlyout />
    </div>
  );
}

export default App;
