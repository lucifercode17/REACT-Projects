import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  // let counter = 13;
  let n =0;
  let [counter,setCounter] = useState(n);

  const addValue = () =>{
    // counter = counter +1;

    console.log("value added to " + counter)
    if(counter<20){

      setCounter(counter+1);
      n = counter +1;
    }
    
  }
  let removevalue =() =>{
    if(counter>0){
      setCounter(counter-1);
    }

  }

  return (
    <>
    <div>

    <h2>counter value : {counter}</h2>
    <button onClick={addValue}>add value</button>
    <br />
    <button onClick={removevalue}>remove value</button>
    </div>
    </>
  )
}

export default App
