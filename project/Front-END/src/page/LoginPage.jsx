import { Link } from "react-router-dom"
import { LoginBox, LoginButton, LoginInput, RowLoginInputDiv } from "../assets/css/LoginStyle"

export default function LoginPage() {
  return (
    <LoginBox className="center-box">
      <img src="favicon.svg" />
      <h1>پیام رسان لیتیوم</h1>
      <RowLoginInputDiv className="flex">
        <i class="bi bi-envelope"></i>
        <LoginInput type="email" placeholder="ایمیل" />
      </RowLoginInputDiv><br/>
      <LoginButton>ادامه</LoginButton><br/>
      <p style={{color:'white',textAlign:'center'}}>قبل از ادامه، <Link to={'/user/terms'}>قوانین و مقررات</Link> و همچنین <br/> <Link to={'/user/privacy'}>حریم خصوصی</Link> کاربر را مطالعه کنید.</p>
    </LoginBox>
  )
}