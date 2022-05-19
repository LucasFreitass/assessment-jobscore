<h1 align="center"> Project to Assessment - JobScore </h1>

The project intends to develop a complete application, divided between backend and frontend.

In the backend, an API was developed that consumes an External API, saves the data in the database and creates a new endpoint, so that the developed API can be consumed in the frontend.

In the frontend, an application was developed that consumes the backend API and displays the data.

Finally, automated tests were performed on the backend using Jest.


# Prerequisites

- NodeJS
- Yarn
- MongoDB Atlas

After accomplish all the prerequisites, clone the repository in your machine.
```bash
 git clone https://github.com/LucasFreitass/assessment-jobscore.git
```


# Running the application


### Back-end

- Enter in repositorie
```bash
 cd ./backend
```
 - Install dependencies
 ```bash
 yarn install
```
 - To get the back-end running, execute:
 ```bash
 yarn dev
```
Routes: 
  localhost:3333/ (Database data ) and localhost:3333/importJobScore ( Data API JobScore)

### Front-end

- Enter in repositorie
```bash
 cd ./frontend
```
 - Install dependencies
 ```bash
 yarn install
```
 - To get the front-end running, execute:
 ```bash
 yarn start
```

# Built With
- Express 
- ReactJS  
- TypeScript
- Styled-Components 
- Jest 
   
# Authors
Lucas Eduardo Rosa de Freitas- [Perfil linkedin](https://www.linkedin.com/in/lucas-rfreitas/) 
