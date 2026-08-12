import React from "react";  
import { Footer, Header } from "./Components";
import { Outlet } from "react-router";
function Layout(){
  return(
    <>
    
    <Header/>
    <Outlet/>
    <Footer/>


    </>
  )
}
export default Layout;