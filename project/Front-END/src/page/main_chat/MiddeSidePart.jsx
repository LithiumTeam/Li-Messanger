import { useState } from "react";
import { ChatBox, ChatBoxProfileImage, MiddleSide, MiddleTop, SearchBoxInput, SearchButton, UnreadedMessages } from "../../assets/css/MainChatStyle";

export default function MiddleSidePart() {

  const [activeChat, setActiveChat] = useState(null);

  let chats = [
    {
      name: 'Artin',
      profile_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP5O2d-tvSp-5HIMmMah_PkGyXHp9lxpFCjsTvPUl8mMrGMqUlCSQ00uy0&s=10',
      unread_messages: 3,
      last_message: {
        send_time: '24 آذر',
        message: 'من عمام زمان سرطان هام'
      }
    },
    {
      name: 'Shayan',
      profile_image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP5O2d-tvSp-5HIMmMah_PkGyXHp9lxpFCjsTvPUl8mMrGMqUlCSQ00uy0&s=10',
      unread_messages: 0,
      last_message: {
        send_time: '17 آذر',
        message: 'سلام چطوری؟',
      }
    }
  ]

  function handleChatClick(index) {
    setActiveChat(prev => prev === index ? null : index);
  }

  return (
    <MiddleSide>
      <MiddleTop dir="rtl">
        <h1 style={{ color: 'white' }}>پیامرسان لیتیوم</h1>
        <div className="flex" style={{ gap: '10px' }}>
          <SearchButton>
            <i className="bi bi-search"></i>
          </SearchButton>
          <SearchBoxInput type="text" placeholder="جست و جوی مخاطبین" />
        </div>
      </MiddleTop>

      <div>
        {
          chats.map((element, index) => {
            return (
              <ChatBox
                key={index}
                className={activeChat === index ? "active" : ""}
                onClick={() => handleChatClick(index)}>
                <div className="flex middle-chat-box-left-side-div">
                  <ChatBoxProfileImage src={element.profile_image} alt="" />

                  <div>
                    <h3 style={{ color: 'white' }}>{element.name}</h3>
                    <p>{element.last_message.message}</p>
                  </div>
                </div>

                <div>
                  <p className="send-date">{element.last_message.send_time}</p>

                  {element.unread_messages > 0 && (
                    <UnreadedMessages>
                      <span>{element.unread_messages}</span>
                    </UnreadedMessages>
                  )}
                </div>
              </ChatBox>
            )
          })
        }
      </div>
    </MiddleSide>
  )
}