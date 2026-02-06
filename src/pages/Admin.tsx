import { Outlet, Link } from "react-router-dom";

const Admin = () => {
    return (
        <div className="container py-4">
            <h1 className="mb-4 text-center">Пиццерия 1</h1>

            <nav className="mb-4 d-flex justify-content-center gap-2">
                <Link to="dishes" className="btn btn-primary">
                    Блюда
                </Link>
                <Link to="orders" className="btn btn-success">
                    Заказы
                </Link>
            </nav>

            <div className="p-4 bg-light rounded shadow-sm">
                <Outlet />
            </div>
        </div>
    );
};

export default Admin;
