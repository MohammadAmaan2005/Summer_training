import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {

  const [message,setMessage] = useState("");
  const [isTyping,setIsTyping] = useState(false);
  const [chat,setChat] = useState([
  {
    sender:"bot",
    text:"👋 Hello Amaan! Welcome to AI Chat Assistant."
  }
]);

const chatEndRef = useRef(null);

useEffect(() => {
  chatEndRef.current?.scrollIntoView({
    behavior: "smooth"
  });
}, [chat, isTyping]);

  const sendMessage = ()=>{

  if(message.trim()==="") return;
 
  let userMessage = message;

setChat([
  ...chat,
  {sender:"user",text:userMessage}
]);

setMessage("");

setIsTyping(true);

  setTimeout(()=>{

  let reply = "";

  if(userMessage.toLowerCase().includes("hello")){
    reply = "👋 Hi Amaan!";
  }
  else if(userMessage.toLowerCase().includes("name")){
    reply = "🤖 My name is AI Assistant";
  }
  else if(userMessage.toLowerCase().includes("how are you")){
    reply = "😎 I am fine. What about you?";
  }
  else{
    reply = "🤖 Sorry, I am still learning.";
  }

  setChat(prev=>[
    ...prev,
    {sender:"bot",text:reply}
  ]);

  setIsTyping(false);

},1500);
}

  return (
    <div className="container">

      <h1>🤖 Nova AI Assistant</h1>
      
      <div className="chatbox">

        {
          chat.map((msg,index)=>(
            <div
              key={index}
              className={msg.sender==="user" ? "user" : "bot"}
            >
              {msg.text}
            </div>
          ))
        }
        {
  isTyping &&
  <div className="bot">
    🤖 Typing...
  </div>
}

<div ref={chatEndRef}></div>

      </div>

      <div className="input-area">

        <input
  type="text"
  placeholder="Ask anything..."
  value={message}
  onChange={(e)=>setMessage(e.target.value)}
  onKeyDown={(e)=>{
    if(e.key==="Enter"){
      sendMessage();
    }
  }}
/>

        <button onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>
  );
}

export default App;