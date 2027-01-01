import { useContext,useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

export default function MainChatPage() {
  const data = useContext(AuthContext);

  useEffect(() => {
	  data.CheckSessionHandler();
  },[])
  return (
	  <>
	  </>
  );
}
