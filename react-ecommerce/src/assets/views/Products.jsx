import useSWR from "swr";
import clienteAxios from "../config/axios";
import Product from "../components/Product";

const Products = () => {
    const token = localStorage.getItem('AUTH_TOKEN');
    const fetcher = () => clienteAxios('/api/productos', {
        headers:{
            Authorization: `Bearer ${token}`
        }
    }).then(data => data.data)

    const {data, error, isLoading} = useSWR('/api/productos', fetcher, {refreshInterval:10000})

    if(isLoading) return 'Cargando...'
    return (
        <div>
            <h1 className="text-4xl font-black">Productos</h1>
            <p className="my-10 text-2xl">
                Maneja la disponibilidad desde aqui
            </p>
            

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {data.data.map(product =>(
                    <Product key={product.id} product={product} buttonTrue={true}/>
                ))}
            </div>
        </div>
    )
}

export default Products
