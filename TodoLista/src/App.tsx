import { createContext, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import InputArea from './components/inputArea'
import Tables from './components/Table'

type TableContextType={
  finished:boolean[],
  tableText:string[],
  setTableText: (e:string)=>void
  setfinished: (e:boolean)=>void
  toggleFinished?: (index:number)=>void
}
export const TableContext=createContext<TableContextType>(
  {finished:[],tableText:[],setTableText: ()=>{},setfinished:()=>{},toggleFinished:()=>{}}
)

type TextContextType ={
    text:string,
    setText:(newText:string)=>void
  }
export const TextContext= createContext<TextContextType>(
  {text:"",setText:()=>{}}
)
 
const App=()=> {
  
  
  const [text,setTexts]=useState("")

  const [tableText, setTableText] = useState<string[]>([])
  const [finished, setfinished] = useState<boolean[]>([])
const toggleFinished=(idx:number)=>{
  setfinished(finished.map((val, i) => i === idx ? !val : val))
}

  useEffect(()=>{
    console.log(tableText,finished)
  },[tableText])

  const setTableTextFun=(e:string)=>{
    setTableText([...tableText,e])
  }
  const setTableboolFun=(e:boolean)=>{
    setfinished([...finished,e])
  }
  const setText=(newText:string)=>{
    setTexts(newText)
  }
  
  return (
    <>
    <header>
      TODO
    </header>
    <div>
      <TableContext.Provider value={{tableText:tableText, setTableText:setTableTextFun, finished:finished, setfinished:setTableboolFun,toggleFinished:toggleFinished}}>
      <InputArea/>
      <Tables/>
      
      
      </TableContext.Provider>
    </div>
        
    </>
    
  )
  
}

export default App
