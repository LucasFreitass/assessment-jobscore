import { Header } from "./components/Header";
import { JobList } from "./components/JobList";
import { GlobalStyle } from "./styles/global";
import "./App.css";

export function App() {
  return (
    <>
      <Header />
      <JobList />
      <GlobalStyle />
    </>
  );
}


