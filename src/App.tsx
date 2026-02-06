import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import AdminDishes from "./pages/AdminDishes";
import AdminOrders from "./pages/AdminOrders";
import CartPage from "./pages/CartPage";

const App = () => (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<CartPage />} />

            <Route path="/admin" element={<Admin />}>
                 <Route index element={<Navigate to="dishes" replace />} />
                <Route path="dishes" element={<AdminDishes />} />
                <Route path="orders" element={<AdminOrders />} />
            </Route>
        </Routes>
    </BrowserRouter>
);

export default App;
