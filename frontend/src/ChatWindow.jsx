import "./ChatWindow.css";
import Chat from "./Chat.jsx"
import { useContext ,  useState  , useEffect} from "react";
import { MyContex } from "./MyContex.jsx";
import {PacmanLoader} from "react-spinners";
function ChatWindow(){

    const {prompt , setPrompt , reply , setReply , currThreadId , prevChats, setPrevChats , setNewChat} =  useContext(MyContex);
    const [loading , setLoading] = useState(false);
    const [isOpen , setIsOpen] = useState(true);
     const getReply = async () => {
        setLoading(true);
        setNewChat(false)
        console.log("message" , prompt , "currThreadId" , currThreadId);
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadId: currThreadId
            })
        };

        try{
            const response = await fetch("http://localhost:8080/api/chat" , options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);
        }catch(err){
            console.log(err)
        }
        setLoading(false);
    }

    // append new chat to prevChats 
    useEffect(() => {
        if(prompt && reply){
            setPrevChats(prevChats => [
                ...prevChats, {
                    role: "user",
                    content: prompt
                },{
                    role: "assistant",
                    content: reply 
                }
            ]);
            setPrompt(""); 
        }
    } , [reply]);


    const handleProfileClick = () => {
         setIsOpen(!isOpen);
    }
    return (
        <div className="chatWindow">
            <div className="navbar">
                <span>FYIgpt <i className="fa-solid fa-chevron-down"></i></span>
                <div className="userIconDiv">
                    <span className="userIcon" onClick={handleProfileClick}><i className="fa-solid fa-user"></i></span>
                </div>
            </div>

            {
                isOpen && 
                <div className="dropDown">
                    <div className="dropDownItem">
                    <i className="fa-solid fa-cloud-arrow-up"></i> Upgrade plan
                    </div>
                    <div className="dropDownItem">
                    <i className="fa-solid fa-gear"></i> Settings
                    </div>
                    <div className="dropDownItem">
                    <i className="fa-solid fa-arrow-right-from-bracket"></i> Log out
                    </div>
                </div>
            }
            <Chat></Chat>

             <PacmanLoader color="#fff" loading={loading}></PacmanLoader>
             {/* <GridLoader color="#fff"></GridLoader> */}

            <div className="chatInput">
                <div className="inputBox">
                    <input type="text" placeholder="Ask anything" 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)} 
                        onKeyDown={(e) => e.key === 'Enter'? getReply() : ''}
                    >
                    </input>
                    <div id="submit" onClick={getReply} >
                        <i className="fa-solid fa-paper-plane"></i>
                    </div>
                </div>

                <p className="info">
                    FYIgpt can make mistakes. Check important info. see Cookie Preferences.
                </p>
            </div>
        </div>
    )
}

export default ChatWindow;