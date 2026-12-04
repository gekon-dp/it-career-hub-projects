import { CustomProvider } from "./components/customProvider";
import "./App.css";

function App() {
  return (
    <CustomProvider>
      <div className="app">
        <main className="main">
          <div className="container" />
        </main>
      </div>
    </CustomProvider>
  );
}

export default App;
