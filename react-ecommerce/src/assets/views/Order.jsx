import useSWR from "swr";
import clienteAxios from "../config/axios";
import { FormatearDinero } from "../helpers/FormatearDinero";
import useKiosk from "../hooks/useKiosk";

const Order = () => {

    const token = localStorage.getItem('AUTH_TOKEN');
    const fetcher = () => clienteAxios('/api/pedidos', {
        headers:{
            Authorization: `Bearer ${token}`
        }
    })

    const{data, error, isLoading} = useSWR('/api/pedidos', fetcher, {refreshInterval:1000});
    const{handleClickComplete} = useKiosk();
    if(isLoading) return 'cargando';
    
    return (
        <div>
            <h1 className="text-4xl font-black">Ordenes</h1>
            <p className="my-10 text-2xl">
                Administra las ordenes desde aqui
            </p>
            <div className="grid grid-cols-2 gap-5">
                {
                    data?.data.data.map(pedido => (
                        <div key={pedido.id} className="p-5 space-y-2 bg-white border-b shadow">
                            <p className="text-xl font-bold text-slate-600">
                                Contenido del pedido:
                            </p>
                            {pedido.productos.map(products =>(
                                <div key={products.id}
                                className="py-4 border-b-slate-200 last-of-type:border-none">
                                    <p className="text-sm">ID: {products.id}</p>
                                    <p>{products.nombre}</p>
                                    <p>
                                        Cantidad: {''}
                                        <span className="font-bold">{products.pivot.cantidad}</span>
                                    </p>
                                </div>
                            ))}
                            <p className="text-lg font-bold text-slate-600">
                                Cliente: {''}
                                <span className="font-normal">{pedido.user.name}</span>
                            </p>
                            <p className="text-lg font-bold text-amber-600">
                                Total a pagar:{''}
                                <span className="font-normal text-slate-600">{FormatearDinero(pedido.total)}</span>
                            </p>

                            <button type="button"
                                    onClick={()=>handleClickComplete(pedido.id)}    
                                    className="w-full px-5 py-2 font-bold text-center text-white uppercase bg-indigo-600 rounded cursor-pointer hover:bg-indigo-800"
                                    >Completar
                            </button>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Order
