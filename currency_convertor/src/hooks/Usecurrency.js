import { useState,useEffect } from "react";

function UseCurrencyInfo(Currency){
  const [data,setdata] =useState({});
  useEffect(() =>{
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${Currency}.json`)
    .then((res) => res.json())
    .then((res) => setdata(res) )

  },[Currency])
  return data;
}

export default UseCurrencyInfo;