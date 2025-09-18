import { useCallback, useState,useEffect,useRef } from "react"


function App() {
  const [length,setLength] = useState(8);
  const [numberAllow, setNumberAllow] = useState(false)
  const [charAllow,setCharAllow] = useState(false);
  const[password,setPassword] = useState("");

  //use ref to copy...
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if(numberAllow) str += '0123456789'
    if(charAllow) str += '@#$%&_-!'

    for(let i =1; i <= length; i++){
      let char = Math.floor(Math.random()*str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass)
  },[length,numberAllow,charAllow,setPassword])

  const copyToClipboard = useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllow,charAllow,passwordGenerator])
    return(
      <div className="  w-full max-w-md mx-auto shadow-lg rounded-lg px-4 my-8 bg-gray-700 text-orange-500" >
        <h1 className="text-white text-center my-3">Password Generator</h1>
        <div className="flex overflow-hidden mb-4 shadow rounded-lg">
          <input type="text" value={password} className="outline-none w-full py-1 px-3 bg-amber-50" placeholder="password" readOnly ref={passwordRef}  />
          <button className="bg-blue-700 text-white px-3 py-0.5 shrink-0 hover:bg-blue-400 hover:font-bold" onClick={copyToClipboard}>Copy</button>
        </div>

        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <input type="range" min={6} max={10} className="cursor-pointer" onChange={(e) =>{setLength(e.target.value)}} />
            <label >Length : {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input id="numberInput" type="checkbox" defaultChecked={numberAllow} onChange={()=>{
              setNumberAllow((prev)=> !prev);
            }}/>
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input id="charInput" type="checkbox" defaultChecked={charAllow} onChange={()=>{
              setCharAllow((prev)=> !prev);
            }}/>
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    );

  }
    export default App
