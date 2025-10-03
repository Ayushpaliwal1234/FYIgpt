import "./Sidebar.css"; 
import { MyContex } from "./MyContex";
import { useContext, useEffect } from "react";
import {v1 as uuidv1} from 'uuid';
function Sidebar(){
    const { allThread , setAllThread , currThreadID , setNewChat , setPrompt , setReply, setCurrThreadId , setPrevChats }= useContext(MyContex);

    const getAllThreads = async () => {
        try{
            const response = await fetch("http://localhost:8080/api/thread")
            const res = await response.json();
            const filteredData = res.map(thread => ({threadId : thread.threadId , title : thread.title}));
            // console.log(filteredData);
            setAllThread(filteredData);
        }catch(err){
            console.log(err);
        }
    };

    useEffect(() => {
        getAllThreads();
    },[currThreadID]);

    const createNewChat = () => {
        setNewChat(true); 
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv1());
        setPrevChats([]);
    }

    const changeThread =  async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try{
            const response = await fetch(`http://localhost:8080/api/thread/${newThreadId}`); 
            const res = await response.json();
            console.log(res);
            setPrevChats(res);
            setNewChat(false);
        }catch(err){
            console.log(err);
        }
    }

    const deleteThread = async (threadId) => {
        try{
            const response = await fetch(`http://localhost:8080/api/thread/${threadId}` , {method: "DELETE"});
            const res = await response.json();
            console.log(res);

            setAllThread(prev => prev.filter(thread => thread.threadId !==  threadId));

            if(threadId == currThreadID){
                createNewChat();
            }
        }catch(err){
            console.log(err);
        }
    }
    return (
        <section className="sidebar">
            <button onClick={createNewChat}>
                <img src="\public\FYI.png" alt="GPT logo" className="logo" />
               <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>

            <ul className="history">
                {
                    allThread?.map((thread , idx) => {
                        return <li key={idx}  
                        onClick={(e) => changeThread(thread.threadId)}
                        className={thread.threadId === currThreadID ? "highlighted" : " "}>
                             {thread.title}
                            <i className="fa-solid fa-trash-can"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteThread(thread.threadId);
                                }}
                                ></i>
                            </li>;
                    })
                }
            </ul>


            {/* sign by */}
            <div className="sign">
                <p>By Aayush paliwal &hearts;</p>
            </div>

        </section>
    )
}


export default Sidebar;