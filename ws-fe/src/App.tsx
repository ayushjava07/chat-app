import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const messref=useRef(null);
  const[sockets,setsockets]=useState();
  const sendmessage=()=>{
    //@ts-ignore
    const message=messref.current.value;
    if(!sockets){
      return;
    }
    //@ts-ignore
    sockets.send(message);

  }
  useEffect(()=>{   
  const ws=new WebSocket("ws://localhost:8085");
  setsockets(ws);
  ws.onmessage=(ev)=>{
  alert(ev.data);
  }
  },[])

  return (
    <>
      <input ref={messref} type="text" placeholder="enter message" />
      <button onClick={sendmessage}>send</button>
    </>
  );
}

export default App;
