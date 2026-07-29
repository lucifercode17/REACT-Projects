import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Component  from './component.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*  we use this when we have to use multiple line but in the react it a rule  you can only return only one tag so we started usinf fregment tag for <></> */}
    <>
    <Component/>
    <App />
    
    </>
  </StrictMode>,
)
