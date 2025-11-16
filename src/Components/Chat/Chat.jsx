import React, {useEffect, useRef, useState} from 'react';
import {Button, CloseButton} from "react-bootstrap";
import Message from "../Message/Message";
import './Chat.css'

const Chat = ({chaRoom, closeChat, messages, sendMessage}) => {
    const [message, setMessage] = useState("");
    const messageEndRef = useRef();
    useEffect(() => {
        messageEndRef.current.scrollIntoView();
    }, [messages]);

    const onSendMessage = () =>{
        sendMessage(message);
        setMessage("");
    };
    return (
        <div className="chatCont">
            <div className="topPart">
                <header className="chatHeader">
                    <div className="chatRoom">{chaRoom}</div>
                    <CloseButton onClick={closeChat}/>
                </header>
                <div className="mainInChat">
                    {messages.map((messageInfo, index) => (
                        <Message messageInfo={messageInfo} key={index}/>
                    ))}
                    <span ref={messageEndRef}/>
                </div>
            </div>
            <div className="inputChatPart">
                <input type="text"
                       className="inputChat"
                       value={message}
                       onChange={(e) => setMessage(e.target.value)}
                       placeholder="Enter message"
                />
                <Button className="inputBtn" variant="primary" onClick={onSendMessage}>Отправить</Button>
            </div>
        </div>
    );
};

export default Chat;