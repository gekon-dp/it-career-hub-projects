import Header from "./components/header";
import Container from "./components/container";
import NoteList from "./components/noteList";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Container>
        <NoteList />
      </Container>
      <Footer />
    </div>
  );
}

export default App;
