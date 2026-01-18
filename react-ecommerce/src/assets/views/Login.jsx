import { Link } from "react-router-dom"
import { createRef, useState } from "react"
import Alert from "../components/Alert";
import { useAuth } from "../hooks/useAuth";
const Login = () => {
    const emailRef = createRef();
    const passwordRef = createRef();

    const[errors, setErrors] = useState([]);
    const {login} = useAuth({
        middleware:'guest',
        url: '/'
    });

    const handleLoginOnSubmit = async e => {
        e.preventDefault();

        const datos = {
            email: emailRef.current.value,
            password: passwordRef.current.value,
        }

        login(datos, setErrors)
        
    }
    return (
        <>
            <h1 className="text-4xl font-black">Iniciar sesion</h1>
            <p>Para crear un pedido debes iniciar sesion</p>
            <div className="px-5 py-10 mt-10 bg-white rounded-md shadow-md">
                <form action="" onSubmit={handleLoginOnSubmit} noValidate>
                    {errors ? errors.map((error, i) => <Alert key={i}>{error}</Alert>) : null }
                    <div className="mb-4">
                        <label className="text-slate-600" htmlFor="email">Email:</label>
                        <input id="email" type="text" 
                            className="w-full p-3 mt-2 bg-gray-50" 
                            name="email" 
                            placeholder="Tu email"
                            ref={emailRef}
                        />
                    </div>
                    <div className="mb-4">
                        <label className="text-slate-600" htmlFor="password">Password:</label>
                        <input id="password" type="password" 
                            className="w-full p-3 mt-2 bg-gray-50" 
                            name="password" 
                            placeholder="Tu password"
                            ref={passwordRef}
                        />
                    </div>
                    <input type="submit" value="Iniciar sesion" 
                        className="w-full p-2 font-bold text-white uppercase transition-all bg-indigo-600 rounded-md cursor-pointer focus:border-indigo-200 hover:bg-indigo-800" />
                </form>
            </div>

            <nav className="mt-5 font-bold">
                <Link to='/auth/register'>
                    ¿No tienes cuenta, registrate?
                </Link>
            </nav>
        </>
    )
}

export default Login