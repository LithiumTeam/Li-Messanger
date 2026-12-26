all of the api's:


```
http://localhost:5500/api/auth/auth
```

method post
this api gets the email and the password and if the email was new it creates a new user if the email is not new it just creates the session 

---

```
http://localhost:5500/api/auth/profile
```

method get
this api shows that is the user logged in or not 

---

```
http://localhost:5500/api/auth/logout
```

method get
this api removes the session of the user

