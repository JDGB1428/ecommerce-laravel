import { createRef, useState } from "react"
import { Link } from "react-router-dom"
import Alert from "../components/Alert";
import { useAuth } from "../hooks/useAuth";


const Register = () => {
    const nameRef = createRef();
    const emailRef = createRef();
    const passwordRef = createRef();
    const password_confirmationRef = createRef();

    const[errors, setErrors] = useState([]);

    const {register} = useAuth({middleware:'guest', url: '/'});

    const handleOnSubmit = async e => {
        e.preventDefault();

        const datos = {
            name: nameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            password_confirmation:password_confirmationRef.current.value
        }
        
        register(datos, setErrors);
    }
    return (
        <>
            <h1 className="text-4xl font-black">Crea tu cuenta</h1>
            <p>Crea tu cuenta llenando el formualrio</p>
            <div className="px-5 py-10 mt-10 bg-white rounded-md shadow-md">
                <form onSubmit={handleOnSubmit} noValidate>
                    {errors ? errors.map( (error, i) => <Alert key={i}>{error}</Alert>) : null}
                    <div className="mb-4">
                        <label className="text-slate-600" htmlFor="nombre">nombre:</label>
                        <input id="nombre" type="text" 
                            className="w-full p-3 mt-2 bg-gray-50" 
                            name="name" 
                            placeholder="Tu nombre"
                            ref={nameRef}
                        />
                    </div>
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
                    <div className="mb-4">
                        <label className="text-slate-600" htmlFor="password_confirmation">Repetir password:</label>
                        <input id="password_confirmation" type="password" 
                            className="w-full p-3 mt-2 bg-gray-50" 
                            name="password_confirmation" 
                            placeholder="Repite tu password"
                            ref={password_confirmationRef}
                        />
                    </div>

                    <input type="submit" value="Crear cuenta" 
                        className="w-full p-2 font-bold text-white uppercase transition-all bg-indigo-600 rounded-md cursor-pointer focus:border-indigo-200 hover:bg-indigo-800" />
                </form>
            </div>
            <nav className="mt-5 font-bold">
                <Link to='/auth/login'>
                    ¿Estas registrado, Inicia sesion aquí?
                </Link>
            </nav>
        </>
    )
}

export default Register