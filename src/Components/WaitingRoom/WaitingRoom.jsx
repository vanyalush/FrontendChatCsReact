import React, { useState } from 'react';
import "./WaitingRoom.css";
import Form from 'react-bootstrap/Form';
import { Button } from "react-bootstrap";

const WaitingRoom = ({ joinChat }) => {
    const [userName, setUserName] = useState("");
    const [chatRoom, setChatRoom] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();
        const trimmedUserName = userName.trim();
        const trimmedChatRoom = chatRoom.trim();
        if (!trimmedUserName || !trimmedChatRoom) {
            alert("Пожалуйста, заполните все поля");
            return;
        }
        joinChat(trimmedUserName, trimmedChatRoom);
    };

    return (
        <Form onSubmit={onSubmit} autoComplete="off">
            <div>Chat</div>
            <Form.Group className="FormGroup" controlId="userName">
                <Form.Label>Имя пользователя</Form.Label>
                <Form.Control
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    name="chat_user_name_2025"
                    placeholder="Введите ваше имя"
                />
            </Form.Group>
            <Form.Group className="FormGroup" controlId="chatRoom">
                <Form.Label>Название чата</Form.Label>
                <Form.Control
                    type="text"
                    value={chatRoom}
                    onChange={(e) => setChatRoom(e.target.value)}
                    name="chat_room_id_xyz"
                    placeholder="Введите название чата"
                />
            </Form.Group>
            <Button className="WaitingBtn" variant="success" type="submit">
                Присоединиться
            </Button>
        </Form>
    );
};

export default WaitingRoom;