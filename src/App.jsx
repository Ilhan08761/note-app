import React from "react";
import Header from "./components/header";
import Main from "./components/main";
import Footer from "./components/footer";
import NoteList from "./components/noteList";
import "./App.css";

function App() {
  return (
    <div className="appWrapper">
      <Header />
      <Main>
        <NoteList />
      </Main>
      <Footer />
    </div>
  );
}

export default App;
