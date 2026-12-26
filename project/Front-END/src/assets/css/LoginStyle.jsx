import styled from "styled-components";

export const Container = styled.section`
    width:100%;
    height:100vh;
    display:flex;
    align-items:center;
    justify-content:center;
    background-color:#06040f;
`

export const LoginBox = styled.div`
    width: 550px;
    height: 600px;
    border-radius: 35px;
    border: 2px solid var(--dark-purple);
    display: flex;
    align-items: center;
    background-color:#0c0a17;
    flex-direction: column;
    gap:10px;
    backdrop-filter:blur(10px);
    padding-top:4%;
    &:hover{
    	transform: translateY(-2%);
	box-shadow:0px 0px 30px var(--dark-purple);
    }
`;

export const TopPart = styled.div`
    width:100%;
    height:40%;
    display:flex;
    align-items: center;
    flex-direction: column;
    gap:5px;

`

export const Logo = styled.img`
    width:80px;
`

export const LogoTitle = styled.h1`
    font-size:40px;
    color:white;
`

export const LogoDec = styled.p`
    font-size:20px;
    color:#81818d;
    margin-top:-2%;
`

export const InputList = styled.div`
    width:100%;
    height:35%;
    display:flex;
    flex-direction:column;
    align-items:center;
    gap:20px;
`

export const ItemInput = styled.div`
    width:100%;
    display:flex;
    align-items:center;
    justify-content:center;
    position:relative;
`

export const Input = styled.input`
    width:90%;
    height:55px;
    border-radius: 20px;
    background-color:#0f0f1b;
    border:2px solid #181824;
    color:#848395;
    outline:none;
    font-size:20px;
    direction:ltr;
    padding-left:9%;

    &::placeholder{
    	color:#848395;
    }
`

export const InputIcon = styled.img`
    width:30px;
    position:absolute;
    left:7%;
    bottom:23%;
`

export const PasswordInputIcon = styled.img`
    width:30px;
    position:absolute;
    right:7%;
    bottom:23%;
`

export const BottomPart = styled.div`
    width:100%;
    display:flex;
    align-items:center;
    justify-content:center;
    flex-direction:column;
    gap:10px;
`

export const Button = styled.button`
    width:90%;
    height:60px;
    color:white;
    font-size:20px;
    background:#6936fd;
    border:none;
    outline:none;
    border-radius:25px;
`

export const AlertMessage = styled.p`
    color:#5132b3;
    font-size:20px;
    font-weight:bolder;
`
