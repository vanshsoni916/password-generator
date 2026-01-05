import { useState,useCallback, useEffect, useRef} from 'react'

function App() {
  const [length, setLength]=useState(8);
  const [numberAllowed, setNumberAllowed]=useState(false);
  const [charAllowed,setCharAllowed]=useState(false);

  const [password, setPassword]= useState("");
  const passwordRef=useRef(null);

  const passwordGenerator= useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed)str+="0123456789";
    if(charAllowed)str+="~`!@#$%^&*_-+={}[]"

    for (let i =1; i <=length; i++){
      let char = Math.floor(Math.random()*str.length+1)

      pass+=str.charAt(char)
     
    }

    setPassword(pass);
  },[length,numberAllowed,charAllowed,setPassword])

  const copyPasswordtoClipBoard=useCallback(()=>{
    //for better user experience highlight the copied text:

    passwordRef.current?.select();
    //for copying specific length of the password text:
    passwordRef.current?.setSelectionRange(0,length);
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passwordGenerator()
  }, [length,numberAllowed,charAllowed,passwordGenerator])
  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 ">
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          
          <input
          type="text"
          value={password}
          ref={passwordRef}
          className="outline-none w-full py-1 px-4 text-center bg-white"
          placeholder="Password"
          readOnly
          />
          
          <button onClick={copyPasswordtoClipBoard} className="outline-none cursor-pointer text-white px-2 py-0.5 shrink-0" style={{backgroundColor:"blue"}}>
            Copy
          </button>
        </div>
        
        <div className="flex text-sm gap-x-2">
          <div  className='flex items-center gap-x-1'>
            <input
             type="range"
             min={6}
             max={100}
             value={length}
             className='cursor-pointer'
             onChange={(e)=>{setLength(e.target.value)}}
            />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
             type="checkbox" 
             defaultChecked={numberAllowed}
             id='numberInput'
             className='cursor-pointer'
             onChange={()=>{setNumberAllowed(prev=> !prev)}}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className='flex items-center gap-x-1'>
            <input
             type="checkbox" 
             defaultChecked={numberAllowed}
             id='charInput'
             className='cursor-pointer'
             onChange={()=>{setCharAllowed(prev=> !prev)}}
            />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
