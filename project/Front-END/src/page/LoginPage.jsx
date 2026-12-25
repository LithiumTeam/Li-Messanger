import { Link } from "react-router-dom"
import { Container,LoginBox,TopPart,Logo,LogoTitle,LogoDec,InputList,ItemInput,Input,InputIcon,Button } from "../assets/css/LoginStyle"

export default function LoginPage() {
  return (
    <Container>
    	<LoginBox>
	  <TopPart>
	 	 <Logo src="./favicon.svg"/>
	  	<LogoTitle>Lithium Messenger</LogoTitle>
	  	<LogoDec>Login & SignUp</LogoDec>
	  </TopPart>

	  <InputList>
	 	<ItemInput>
	  		<Input type="email" placeholder="Email address" />
	 		<InputIcon src="/src/assets/image/email.svg" />
	  	</ItemInput>

	 	<ItemInput>
	  		<Input type="password" placeholder="Password" />
	 		<InputIcon src="/src/assets/image/lock.svg" />
	  	</ItemInput>

	  </InputList>

	<Button type="submit"> Submit </Button>
    	</LoginBox>
    </Container>
  )
}
