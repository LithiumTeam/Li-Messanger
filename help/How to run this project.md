How to run this project:

# Linux :

# clone the project :
```
git clone https://github.com/LithiumTeam/Li-Messanger.git
```


## running Back end:

create a database with what name you want with mysql then run this sql command in it : 
```
CREATE TABLE `user` (
  `ID` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(300) NOT NULL,
  `password` varchar(200) DEFAULT NULL,
  `date_joined` date NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
```

then open bash and go to the backend directory:
```
cd Li-Messanger/project/Backend/
```

then install the packages : 
```
npm install
```

then create the .env file :
```
touch .env
```

and open the file with a text editor and put this in it : 
```
PORT = "enter the port"

DB_HOST = "enter the db host"
DB_USER = "enter your username"
DB_PASSWORD = "enter your password"
DB_DATABASE = "enter the database name"

SECRET_KEY = "enter the secret key"
```

a example for the .env file : 
```
PORT = "5500"

DB_HOST = "localhost"
DB_USER = "root"
DB_PASSWORD = "123456"
DB_DATABASE = "lithium_messenger"

SECRET_KEY = "fieqhofwogowrgnnnggnggngn"
```

then run the backend :
```
nodemon index.js
```

if you dont have nodemon :
```
sudo npm install -g nodemon 
```

## running FrontEnd:

go to the frontend folder :
```
cd Li-Messanger/project/Frontend
```

then install the packages : 
```
npm run dev
```

---
# Windows :

# clone the project :
```
git clone https://github.com/LithiumTeam/Li-Messanger.git
```


## running Back end:

create a database with what name you want with mysql then run this sql command in it : 
```
CREATE TABLE `user` (
  `ID` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `username` varchar(100) NOT NULL,
  `email` varchar(300) NOT NULL,
  `password` varchar(200) DEFAULT NULL,
  `date_joined` date NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
```

then open bash and go to the backend directory:
```
cd Li-Messanger/project/Backend/
```

then install the packages : 
```
npm install
```

then create the .env file and open the file with a text editor and put this in it : 
```
PORT = "enter the port"

DB_HOST = "enter the db host"
DB_USER = "enter your username"
DB_PASSWORD = "enter your password"
DB_DATABASE = "enter the database name"

SECRET_KEY = "enter the secret key"
```

a example for the .env file : 
```
PORT = "5500"

DB_HOST = "localhost"
DB_USER = "root"
DB_PASSWORD = "123456"
DB_DATABASE = "lithium_messenger"

SECRET_KEY = "fieqhofwogowrgnnnggnggngn"
```

then run the backend :
```
nodemon index.js
```

if you dont have nodemon :
```
npm install -g nodemon 
```

## running FrontEnd:

go to the frontend folder :
```
cd Li-Messanger/project/Frontend
```

then install the packages : 
```
npm run dev
```

