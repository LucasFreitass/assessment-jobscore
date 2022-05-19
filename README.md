<h1 align="center"> Project to Assessment - JobScore </h1>

This project has a back-end and front-end  applications for lists all Jobs in a given JobScore account using the JobScore Feed API.

# Built With
- Express 
- ReactJS  
- TypeScript
- Styled-Components 
- Jest 

# Prerequisites

- NodeJS
- Yarn
- MongoDB

After accomplish all the prerequisites, clone the repository in your machine.
```bash
$> git clone https://github.com/LucasFreitass/assessment-jobscore.git
```
# Running the database

create the MONGO_URI variable in .env following 
```bash
MONGO_URI=mongodb+srv://username:password@host/database
```

# Running the application


### Back-end

- Enter in repositorie
```bash
$> cd ./backend
```
 - Install dependencies
 ```bash
$> yarn install
```
 - To get the back-end running, execute:
 ```bash
$> yarn dev
```

Or execute in production
 ```bash
$> yarn build
```
```bash
$> node ./dist/bundle.js
```

 - To get the tests running, execute:
 ```bash
$> yarn test
```

<h5>Access to documentation at localhost:3333/api-docs</h5>

### Front-end

- Enter in repositorie
```bash
$> cd ./frontend
```
 - Install dependencies
 ```bash
$> yarn install
```
 - To get the front-end running, execute:
 ```bash
$> yarn start
```
   
# Authors
Lucas Eduardo Rosa de Freitas- [Perfil linkedin](https://www.linkedin.com/in/lucas-rfreitas/) 
