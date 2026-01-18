import Product from "../components/Product";
import clienteAxios from "../config/axios";
import useSWR from "swr";
import useKiosk from "../hooks/useKiosk";


const Index = () => {
    const {categoriesnow} = useKiosk();

    const token = localStorage.getItem('AUTH_TOKEN');
    
    const fetcher = () => clienteAxios('/api/productos', {
        headers:{
            Authorization: `Bearer ${token}`
        }
    }).then(data => data.data)
    
    const { data, error, isLoading } = useSWR('/api/productos', fetcher, {
        refreshInterval: 1000
    })

    if(isLoading) return 'Cargando ...'
    
    const products = data.data.filter(product => product.categoria_id === categoriesnow.id)
    return (
        <>
            <h1 className="text-4xl font-black">{categoriesnow.nombre}</h1>
            <p className="my-10 text-2xl">
                Elige y personaliza tu pedido acontinuación
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {products.map(product =>(
                    <Product key={product.id} product={product} buttonAggre={true}/>
                ))}
            </div>
        </>
    )
}

export default Index