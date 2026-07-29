import { useState } from 'react'


function App() {
  const [colour, setcolour] = useState("red")
  

  return (
    <>
    <div className='w-full h-screen flex flex-wrap justify-center ' style={{background:colour}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 p-3 bg-black rounded-2xl'>
        <button onClick = {() => setcolour("red")}  className='text-white pt-2 pb-2 pl-3 pr-4 m-2.5 bg-red-600 rounded-3xl'>red</button>
        <button onClick = {() => setcolour("blue")} className='text-white pt-2 pb-2 pl-3 pr-4 m-2.5 bg-blue-600 rounded-3xl'>blue</button>
        <button onClick = {() => setcolour("green")} className='text-white pt-2 pb-2 pl-3 pr-4 m-2.5 bg-green-600 rounded-3xl'>green</button>
        <button onClick = {() => setcolour("yellow")} className='text-white pt-2 pb-2 pl-3 pr-4 m-2.5 bg-yellow-200 rounded-3xl'>yellow</button>
        <button onClick = {() => setcolour("pink")} className='text-white pt-2 pb-2 pl-3 pr-4 m-2.5 bg-pink-800 rounded-3xl'>pink</button>
      </div>
    </div>

    



    </>
  )
}

export default App
