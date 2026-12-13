import { useState } from "react";
import { IconBox, LeftSide } from "../assets/css/MainChatStyle";

export default function MainChatPage() {

  const [activeNumber, setActiveNumber] = useState(0);
  const [currentTheme, setThemeState] = useState('dark');

  function setLeftSideActivision(new_number) {
    setActiveNumber(new_number);
  }

  function setNewThemeState() {
    setThemeState(currentTheme === 'dark' ? 'light' : 'dark');
  }

  return (
    <div className="flex" dir="ltr">
      <LeftSide>
        <img src="favicon.svg" alt="" />

        <div style={{ marginTop: '150px' }}>

          <IconBox className={activeNumber === 0 ? "left-side-icon-active" : ""} onClick={() => setLeftSideActivision(0)}>
            <i className="bi bi-chat-text left-side-icon"></i>
            <p>پیام ها</p>
          </IconBox>

          <br />

          <IconBox className={activeNumber === 1 ? "left-side-icon-active" : ""} onClick={() => setLeftSideActivision(1)}>
            <i className="bi bi-person-lines-fill left-side-icon"></i>
            <p>مخاطبین</p>
          </IconBox>

          <br />

          <IconBox className={activeNumber === 2 ? "left-side-icon-active" : ""} onClick={() => setLeftSideActivision(2)}>
            <i className="bi bi-gear left-side-icon"></i>
            <p>تنظیمات</p>
          </IconBox>

        </div>

        <div style={{ position: 'absolute', bottom: '10px', left: '20px' }}>
          <IconBox onClick={setNewThemeState}>
            <i style={{color:'var(--light-purple)'}} className={`bi ${currentTheme === 'dark' ? 'bi-moon-fill' : 'bi-sun-fill'} theme-button`}></i>
          </IconBox>
        </div>

      </LeftSide>
    </div>
  );
}