import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import clienteAxios from "../config/axios";

const KioskContext = createContext();

const KioskProvider = ({children}) => {

    const [categories, setCategory] = useState([]);
    const [categoriesnow, setCategoriesnow] = useState({})
    const [modal, setModal] = useState(false)
    const [product, setProduct] = useState({});
    const [pedido, setPedido] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(()=>{
        CalculateTotal();
    },[pedido])

    const CalculateTotal = () => {
        const newTotal = pedido.reduce((total, product) => (
            product.precio * product.cantidad + total), 0)
            setTotal(newTotal)
    }

    const GetCategories = async () => {
        const token = localStorage.getItem('AUTH_TOKEN')
        try {
            const {data} = await clienteAxios('/api/categorias', {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            });
            setCategory(data.data)
            setCategoriesnow(data.data[0])  
        } catch (error) {
            console.log(error);
        }  
    }

    useEffect(()=>{
        GetCategories();
    },[])

    const handleClickCategories = id =>{
        const category = categories.filter(category => category.id === id)[0]
        setCategoriesnow(category);  
    }

    const handleClickModal = () =>{
        setModal(!modal);
    }

    const handleSetProduct = product => {
        setProduct(product);
    }

    const handleAggrePedido = ({categoria_id, ...product}) =>{
        if(pedido.some(stateProduct => stateProduct.id === product.id)){
            const actuallyPedido = pedido.map( statePedido => statePedido.id === product.id ? product : statePedido)
            setPedido(actuallyPedido)
            toast.success('Guarado correctamente');
        }else{
            setPedido([...pedido, product])
            toast.success('Agregado al pedido');
        }
    }

    const handleEditCantidad = id => {
        const actuallyCantidad = pedido.filter(product => product.id === id)[0]
        setProduct(actuallyCantidad);
        setModal(!modal)
    }

    const handleEliminarProduct = id =>{
        const pedidoActually = pedido.filter(product => product.id !== id)
        setPedido(pedidoActually)
        toast.success('Eliminado del Pedido') 
    }

    const handleSubmitNewOrder = async(logout) =>{
        const token = localStorage.getItem('AUTH_TOKEN')
        try {
            const {data} = await clienteAxios.post('/api/pedidos', 
            {
                total,
                products:pedido.map(product => {
                    return{
                        id:product.id,
                        cantidad:product.cantidad
                    }
                })
            },
            {
                headers :{
                    Authorization: `Bearer ${token}`
                }
            })

            toast.success(data.message)
            setTimeout(()=>{
                setPedido([]);
            }, 1000)

            setTimeout(()=>{
                localStorage.removeItem('AUTH_TOKEN')
                logout();
            },3000);

        } catch (error) {
            console.log(error);
        }
    }

    const handleClickComplete = async id =>{
        const token = localStorage.getItem('AUTH_TOKEN');
        try {
            await clienteAxios.put(`/api/pedidos/${id}`, null,{
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            
        } catch (error) {
            console.log(error)
        }
    }

    const handleClickAgotado = async id =>{
        const token = localStorage.getItem('AUTH_TOKEN');
        try {
            await clienteAxios.put(`/api/productos/${id}`, null,{
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
        } catch (error) {
            console.log(error)
        }
    }



    return(
        <KioskContext.Provider
            value ={{
                categories,
                categoriesnow,
                handleClickCategories,
                modal,
                product,
                handleSetProduct,
                handleClickModal,
                pedido,
                handleAggrePedido,
                handleEditCantidad,
                handleEliminarProduct,
                total,
                handleSubmitNewOrder,
                handleClickComplete,
                handleClickAgotado
            }}
        >{children}</KioskContext.Provider>
    );
}

export{
    KioskProvider
}

export default KioskContext