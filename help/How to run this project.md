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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE `conversations` (
  `ID` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `user_one_id` int(10) unsigned NOT NULL,
  `user_two_id` int(10) unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`),
  UNIQUE KEY `unique_conversation` (`user_one_id`,`user_two_id`),
  KEY `user_two_id` (`user_two_id`),
  CONSTRAINT `1` FOREIGN KEY (`user_one_id`) REFERENCES `user` (`ID`) ON DELETE CASCADE,
  CONSTRAINT `2` FOREIGN KEY (`user_two_id`) REFERENCES `user` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

CREATE TABLE `messages` (
  `ID` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `conversation_id` int(10) unsigned NOT NULL,
  `sender_id` int(10) unsigned NOT NULL,
  `content` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`),
  KEY `idx_conversation` (`conversation_id`,`created_at`),
  KEY `sender_id` (`sender_id`),
  CONSTRAINT `1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`ID`) ON DELETE CASCADE,
  CONSTRAINT `2` FOREIGN KEY (`sender_id`) REFERENCES `user` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE `conversations` (
  `ID` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `user_one_id` int(10) unsigned NOT NULL,
  `user_two_id` int(10) unsigned NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`),
  UNIQUE KEY `unique_conversation` (`user_one_id`,`user_two_id`),
  KEY `user_two_id` (`user_two_id`),
  CONSTRAINT `1` FOREIGN KEY (`user_one_id`) REFERENCES `user` (`ID`) ON DELETE CASCADE,
  CONSTRAINT `2` FOREIGN KEY (`user_two_id`) REFERENCES `user` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

CREATE TABLE `messages` (
  `ID` int(10) unsigned NOT NULL AUTO_INCREMENT,
  `conversation_id` int(10) unsigned NOT NULL,
  `sender_id` int(10) unsigned NOT NULL,
  `content` text NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`ID`),
  KEY `idx_conversation` (`conversation_id`,`created_at`),
  KEY `sender_id` (`sender_id`),
  CONSTRAINT `1` FOREIGN KEY (`conversation_id`) REFERENCES `conversations` (`ID`) ON DELETE CASCADE,
  CONSTRAINT `2` FOREIGN KEY (`sender_id`) REFERENCES `user` (`ID`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;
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

