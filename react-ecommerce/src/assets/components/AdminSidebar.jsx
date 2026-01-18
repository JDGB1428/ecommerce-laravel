import { Link } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

const AdminSidebar = () => {
    const{logout} = useAuth({middleware:'auth'});
    return (
        <aside className="h-screen md:w-72">
            <div className="p-4">
                <img src="/img/logo.svg" alt="imagen logotipo" className="w-40"/>
            </div>
            
            <nav className="flex flex-col p-4">
                <Link to="/admin" className="text-lg font-bold">Ordenes</Link>
                <Link to="/admin/productos" className="text-lg font-bold">Productos</Link>
            </nav>

            <div className="px-5 my-5">
                <button className="w-full p-3 font-bold text-center text-white truncate bg-red-500" onClick={logout}>
                    Cerrar sesion
                </button>
            </div>
        </aside>
    )
}

export default AdminSidebar
