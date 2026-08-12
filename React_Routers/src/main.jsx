import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './Layout.jsx'
import { Footer, Home,About,Contact,Github, githubInfoLoder } from './Components/index.js'

// const router = createBrowserRouter([
//   {
//     path:'/',
//     element:<Layout/>,
//     children : [
//       {
//         path:'',
//         element:<Home/>
//       },{
//         path: 'about',
//         element:<About/>
//       },
//       {
//         path:'Contact',
//         element: <Contact/>
//       },
//       {
        
//         path:'Github',
//         element:<Github/>
//       }

//     ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element ={}>

    </Route>
  )
  
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
