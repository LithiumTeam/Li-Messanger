let AuthForm = document.querySelector('.LoginForm');
let EmailInput =  document.querySelector('#email');

AuthForm.addEventListener('submit',async (e) => {
	event.preventDefault();

	let email = EmailInput.value;



	AuthForm.remove();
	let res = await fetch("/login/send-otp",{
		method:'POST',
		headers:{'Content-Tpye':'application/json'},
		body:JSON.stringify({email:"leiartrezjah@gmail.com"});
	});
})
