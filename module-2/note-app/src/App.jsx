import Header from "./components/header";
import Container from "./components/container";
import Footer from "./components/footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />
      <Container>{/* Здесь скоро появится NoteList */}</Container>
      <Footer />
    </div>
  );
}

export default App;
