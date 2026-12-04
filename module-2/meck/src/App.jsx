import { CustomProvider } from "./components/customProvider";
import { Header } from "./components/header/index.jsx";
import "./App.css";

function App() {
  return (
    <CustomProvider>
      <div className="app" id="top">
        <Header />
        <main className="main">
          <div className="container" />
        </main>
      </div>
    </CustomProvider>
  );
}

export default App;
