/* eslint-disable react/prop-types */
import { FormatearDinero } from "../helpers/FormatearDinero"
import useKiosk from "../hooks/useKiosk"
const Product = ({ product, buttonAggre = false, buttonTrue = false }) => {

    const { handleClickModal, handleSetProduct, handleClickAgotado} = useKiosk();
    const { nombre, precio, imagen} = product
    return (
        <div className="p-3 bg-white border shadow">
            <img src={`/img/${imagen}.jpg`} alt={`imagen ${nombre}`} />

            <div className="p-5">
                <h3 className="text-2xl font-bold">{nombre}</h3>
                <p className="mt-5 text-4xl font-black text-amber-500">
                    {FormatearDinero(precio)}
                </p>

                {buttonAggre && (
                    <button type="button" onClick={() => { handleClickModal(); handleSetProduct(product); }} className="w-full p-3 mt-5 font-bold text-white uppercase bg-indigo-600 hover:bg-indigo-800">
                        Agregar
                    </button>)}

                {buttonTrue && (
                    <button type="button" onClick={() =>{handleClickAgotado(product.id)}} className="w-full p-3 mt-5 font-bold text-white uppercase bg-indigo-600 hover:bg-indigo-800">
                        Producto agotado
                    </button>
                )}

            </div>
        </div>
    )
}

export default Product
