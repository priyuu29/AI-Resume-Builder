import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './home/index.jsx'
import SignInPage from './auth/sign-in/index.jsx'
import Dashboard from './dashboard/index.jsx'
import { ClerkProvider } from '@clerk/clerk-react'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key')
}
const router =createBrowserRouter([
  {
    // path: '/',
    element: <App/>,
    children:[
     
      {
        path:'/Dashboard',
        element:<Dashboard/>,
      }
    ]
  },
   {
        path: '/',
        element:<Home/>,
      },
  {
  path: '/auth/sign-in',
  element:<SignInPage/>
}
]);


createRoot(document.getElementById('root')).render(

  <StrictMode>
     <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
       <RouterProvider router={router} />
     </ClerkProvider>
  </StrictMode>,
)
