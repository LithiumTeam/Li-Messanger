import LeftSidePart from "./main_chat/LeftSidePart";
import MiddleSidePart from "./main_chat/MiddeSidePart";
import { useContext,useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

export default function MainChatPage() {
  const data = useContext(AuthContext);

  useEffect(() => {
	  data.CheckSessionHandler();
  },[])
  return (
    <div className="flex" dir="ltr">
      <LeftSidePart />
      <MiddleSidePart />
    </div>
  );
}
