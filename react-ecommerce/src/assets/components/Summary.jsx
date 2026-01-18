import { FormatearDinero } from '../helpers/FormatearDinero';
import useKiosk from '../hooks/useKiosk';
import SumaryProduct from './SumaryProduct';
import {useAuth} from '../hooks/useAuth';

const Summary = () => {
    const { pedido, total, handleSubmitNewOrder } = useKiosk();
    const comprobarPedido = () => pedido.length === 0 ;
    const{logout} = useAuth({});

    const handleSummarySubmit = e => {
        e.preventDefault();
        handleSubmitNewOrder(logout);
    }
    return (
        <aside className="h-screen p-5 overflow-y-scroll w-72">
            <h1 className="text-4xl font-black">
                Mi pedido
            </h1>
            <p className="my-5 text-lg">
                Aqui podras ver los resumenes totales de tu pedido
            </p>
            <div className='py-10'>
                {pedido.length === 0 ? (
                    <p className='text-2xl font-bold'>No hay nada que mostar</p>
                ) : (
                    pedido.map( product => (
                        <SumaryProduct key={product.id} product={product}/>
                    ))  
                )}
            </div>
            <p className='mt-10 text-xl'>
                Total: {FormatearDinero(total)}
            </p>

            <form className='w-full' onSubmit={handleSummarySubmit}>
                <div className='mt-5'>
                    <input type="submit"
                        value="Confirmar pedido" 
                        className={`${comprobarPedido() ? 'bg-indigo-100' : 'bg-indigo-600 hover:bg-indigo-800' }  w-full px-5 py-2 font-bold text-center text-white uppercase rounded cursor-pointer`}
                        disabled={comprobarPedido()} 
                    />
                </div>
            </form>
        </aside>
    )
}

export default Summary