import Category from "./Category"
import useKiosk from "../hooks/useKiosk";
import { useAuth } from "../hooks/useAuth";
const Siderbar = () => {
    const {categories} = useKiosk();
    const{logout, user} = useAuth({middleware:'auth'});
    return (
        <div className="md:w-72">
            <div className="p-4">
                <img src="img/logo.svg" className="w-40" alt="" />
            </div>

            <p className="my-10 text-xl">Hola: {user?.name}</p>

            <div className="mt-10">
                {categories.map(category => (
                    <Category key={category.id} category={category}/>
                ))}    
            </div>
            <div className="px-5 my-5">
                <button
                    type="button"
                    className="w-full p-3 font-bold text-center text-white truncate bg-red-600"
                    onClick={logout}>
                    Cancelar Orden
                </button>
            </div>
        </div>
    )
}

export default Siderbar