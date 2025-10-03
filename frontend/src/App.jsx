import './App.css'
import ChatWindow from './ChatWindow.jsx'
import Sidebar from './Sidebar.jsx'
import {MyContex} from './MyContex'
import { useState } from 'react' 
import {v1 as uuidv1} from 'uuid';
function App() {
  const [prompt, setPrompt] = useState("");
  const [reply , setReply] = useState(null)
  const [currThreadId , setCurrThreadId] = useState(uuidv1());
  const [newChat , setNewChat] = useState(true);
  const [prevChats , setPrevChats] = useState([]);
  const [ allThread , setAllThread] = useState([]);

  const providerValues = {
    prompt, setPrompt,
    reply , setReply ,
    currThreadId , setCurrThreadId,
    currThreadID: currThreadId,
    newChat , setNewChat,
    prevChats , setPrevChats,
    allThread , setAllThread
  };
  return (
      <div className='app'>
        <MyContex.Provider value={providerValues}>
          <Sidebar></Sidebar>
          <ChatWindow></ChatWindow>
        </MyContex.Provider>
      </div>
  )
}

export default App
