import { useCallback, useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [length,setLength] = useState(8);
  const[chartor,setchar] = useState(false);
  const[Numbers,setNumber] =useState(false);
  const [Password,setPassword] =useState("");

  //  referncw hook 
  const passwordref = useRef(null);

  const genPassword = useCallback(() =>{
    let pass=""
    let str ="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(Numbers) str += "0123456789";
    if(chartor) str += "!@#$%^&*()";
    for (let index = 1; index <= length; index++) {
      let char = Math.floor(Math.random()*str.length +1);
      pass +=str.charAt(char);

      
    }
    setPassword(pass)

  },[length,chartor,Numbers,setPassword]);
  
  const copyonclipbord = useCallback(()=>{
    passwordref.current?.select()
    window.navigator.clipboard.writeText(Password);
  },[Password])
  


  useEffect(() =>{
    genPassword()

  },[Numbers,chartor,length,genPassword])
  return (
    <>
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
      <div className="w-480px rounded-xl bg-[#1f2937] p-5 shadow-xl">
        {/* Password Field */}
        <div className="flex overflow-hidden rounded-lg">
          <input
            type="text"
            value={Password}
            readOnly
            ref={passwordref}
            className="flex-1 bg-white px-4 py-3 text-lg text-orange-500 outline-none"
          />

          <button onClick={copyonclipbord} className="bg-blue-600 px-5 font-medium text-white transition hover:bg-blue-700">
            copy
          </button>
        </div>

        {/* Slider */}
        <div className="mt-5 flex items-center gap-2">
          <input
            type="range"
            min="6"
            max="30"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="cursor-pointer"
          />

          <span className="text-orange-500">
            Length ({length})
          </span>

          <label className="flex items-center gap-1 text-orange-500">
            <input type="checkbox" defaultChecked ={Numbers} onChange={() =>{setNumber((prev) => !prev)

            }}
            />
            Numbers
          </label>

          <label className="flex items-center gap-1 text-white">
            <input type="checkbox" defaultChecked ={chartor} onChange={() =>{setchar((prev) => !prev)
            }}
            />
            Characters
          </label>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
