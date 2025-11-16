import WaitingRoom from "./Components/WaitingRoom/WaitingRoom";
import 'bootstrap/dist/css/bootstrap.min.css';
import {HubConnectionBuilder} from "@microsoft/signalr";
import {useState} from "react";
import Chat from "./Components/Chat/Chat";

function App() {
    const [connection, setConnection] = useState(null);
    const [chatRoom, setChatRoom] = useState("");
    const [messages, setMessages] = useState([]);

    const joinChat = async (userName, chatRoom) => {
        var connection = new HubConnectionBuilder()
            .withUrl("http://localhost:5245/chat")
            .withAutomaticReconnect()
            .build();

        connection.on("ReceiveMessage", (userName, message) => {
            setMessages((messages) => [...messages, {userName, message}]);
        });

        try{
            await connection.start();
            await connection.invoke("JoinChat", {userName,chatRoom});
            setConnection(connection);
            setChatRoom(chatRoom);
        }catch(e){
            console.error(e);
        }
    };

    const closeChat = async () => {
        await connection.stop();
        setConnection(null);
    }

    const sendMessage = (message) => {
        connection.invoke("SendMessage", message);
    }

  return (
    <div className="App">
        {connection ? (
            <Chat
                messages={messages}
                chaRoom={chatRoom}
                sendMessage={sendMessage}
                closeChat={closeChat}
            />
        ) : (
            <WaitingRoom joinChat={joinChat} />
        )}
    </div>
  );
}


export default App;
