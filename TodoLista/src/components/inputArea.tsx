import {useContext, useState} from 'react'
import { Input } from "./ui/input"
import { TableContext } from '../App'
const InputArea = () => {
    const {setTableText, setfinished} = useContext(TableContext)

    const [text, setText] = useState<string>("")

  return (
    
    <div>
        <Input value={text} onChange={(e)=>setText(e.target.value)} placeholder='Create a new todo...'
        onKeyDown={(i)=>{
            if(i.key==="Enter"){
                setTableText(text)
                setfinished(false)
                setText("")
            }
        }}/>
        
    </div>
  )
  
}

export default InputArea