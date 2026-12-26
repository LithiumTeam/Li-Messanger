import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './App';
import LoginPage from './page/LoginPage';
import { GlobalStyle } from './assets/css/BaseStyle';
import MainChatPage from './page/MainChatPage';
import { FuncProvider } from "./context/AuthContext";

export default function Main() {
  return (
	    <BrowserRouter>
	     <FuncProvider>
	      <GlobalStyle />
	      <Routes>
	        <Route path="/" element={<MainPage />} />
	        <Route path="/login" element={<LoginPage />} />
	        <Route path="/chat" element={<MainChatPage />} />
	      </Routes>
	     </FuncProvider>
	    </BrowserRouter>
	  );
}

createRoot(document.getElementById('root')).render(<Main />);
