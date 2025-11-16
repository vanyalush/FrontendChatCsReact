import React from 'react';
import './Message.css'

const Message = ({messageInfo}) => {
    return (
        <div className="messageCont">
            <span className="userNameInMessage">{messageInfo.userName}</span>
            <div className="message">
                {messageInfo.message}
            </div>
        </div>
    );
};

export default Message;