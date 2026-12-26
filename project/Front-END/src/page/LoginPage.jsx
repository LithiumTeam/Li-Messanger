import { Link } from "react-router-dom"
import { Container,LoginBox,TopPart,Logo,LogoTitle,LogoDec,InputList,ItemInput,Input,InputIcon,PasswordInputIcon,BottomPart,Button,AlertMessage } from "../assets/css/LoginStyle"
import { ToastContainer, toast } from 'react-toastify';
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const data = useContext(AuthContext);
  console.log(data);	
  const PasswordInputHandler = () => {
	  const PasswordInput = document.querySelector('#LoginPassword');

	 if(PasswordInput.type == "password"){ 
		 event.target.src = "/src/assets/image/eye_off.svg";
		 PasswordInput.type = "text";
	 }else{ 
		 event.target.src = "/src/assets/image/eye.svg";
		 PasswordInput.type = "password";
	 }

  }
  
  return (
<>
    <ToastContainer/>
    <Container>
    	<LoginBox>
	  <TopPart>
	 	 <Logo src="./favicon.svg"/>
	  	<LogoTitle>Lithium Messenger</LogoTitle>
	  	<LogoDec>Login & SignUp</LogoDec>
	  </TopPart>

	  <InputList>
	 	<ItemInput>
	  		<Input type="email" placeholder="Email address" id="LoginEmail" />
	 		<InputIcon src="/src/assets/image/email.svg" />
	  	</ItemInput>

	 	<ItemInput>
	  		<Input type="password" placeholder="Password" id="LoginPassword" />
	 		<InputIcon src="/src/assets/image/lock.svg" />
	 		<PasswordInputIcon src="/src/assets/image/eye.svg" onClick={() => {PasswordInputHandler()}}/>
	  	</ItemInput>

	  </InputList>
	  <BottomPart>
	  	<Button type="submit" onClick={() => {data.AuthHandler()}}> Submit </Button>
	  	<AlertMessage id="alert_message"></AlertMessage>
	  </BottomPart>
    	</LoginBox>
  
  </Container>
</>
  )
}
