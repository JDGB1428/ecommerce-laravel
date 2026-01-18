import {createBrowserRouter} from 'react-router-dom'
import Layout from '../layouts/Layout'
import AuthLayout from '../layouts/AuthLayout'
import Index from '../views/Index'
import Login from '../views/Login'
import Register from '../views/Register'
import AdminLayout from '../layouts/AdminLayout'
import Order from '../views/Order'
import Products from '../views/Products'

const Router = createBrowserRouter([
    {
        path:'/',
        element: <Layout/>,
        children:[{
            index:true,
            element: <Index/>
        }]
    },
    {
        path:'/auth',
        element: <AuthLayout/>,
        children:[{
            path:"/auth/login",
            element:<Login/>
        },
        {
            path:'/auth/register',
            element: <Register/>
        }]
    },
    {
        path:'/admin',
        element: <AdminLayout/>,
        children:[{
            index:true,
            element: <Order/>
        },
        {
            path:'/admin/productos',
            element: <Products/>
        }]
    }
])

export default Router
