import {createContext} from "react";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export function FuncProvider({children}){

 	const navigate = useNavigate();
	const AuthHandler = async () => {

		const Email = document.querySelector('#LoginEmail').value;
		const Password = document.querySelector('#LoginPassword').value;
		const AlertMessage = document.querySelector('#alert_message');

		if(Email.length < 5){
			AlertMessage.innerHTML = 'email is not valid';
		}else if(Password.length < 5){
			AlertMessage.innerHTML = 'password is not valid';
		}else{
			const res = await fetch("http://localhost:5500/api/auth/auth",{
				method:'POST',
				headers: { "Content-Type": "application/json" },
				credentials: "include",
				body: JSON.stringify({ email:Email , password : Password})
			})

			const data = await res.json();
			if(res.error){
				let error = res.error.replaceAll("/","");

				AlertMessage.innerHTML = error;
			}else{
				toast.success('success', {
					position: "top-left",
					autoClose: 5000,
					hideProgressBar: false,
					closeOnClick: false,
					pauseOnHover: true,
					draggable: true,
					progress: undefined,
					theme: "dark",
				});
				setTimeout(() => {
					navigate('/chat');
				},2000);
			}
		}
	}

	const CheckSessionHandler = async () => {
		const res = await fetch("http://localhost:5500/api/auth/profile",{
			credentials: "include",
		})

		const data = await res.json();

		if(data.error){
			navigate('/login');
		}
	} 

	return (
    	<AuthContext.Provider
   	  value={{AuthHandler,CheckSessionHandler}}>
      		{children}
    	</AuthContext.Provider>
  	);
}
