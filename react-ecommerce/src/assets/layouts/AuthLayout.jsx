import {Outlet} from 'react-router-dom'

const AuthLayout = () => {
    return (
        <main className='flex flex-col items-center max-w-4xl m-auto mt-10 md:mt-28 md:flex-row'>
            <img src="../img/logo.svg" alt="" className='max-w-xs' />
            <div className='w-full p-10 '>
                <Outlet/>
            </div>
        </main>
    )
}

export default AuthLayout