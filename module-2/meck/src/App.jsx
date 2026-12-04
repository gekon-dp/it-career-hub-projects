import { CustomProvider } from "./components/customProvider";
import { Header } from "./components/header";
import { PostsList } from "./components/postsList";
import { PostForm } from "./components/postForm";
import "./App.css";

function App() {
  return (
    <CustomProvider>
      <div className="app" id="home">
        <Header />
        <main className="main">
          <div className="container">
            <div className="layout">
              <PostsList />
              <PostForm />
            </div>
          </div>
        </main>
      </div>
    </CustomProvider>
  );
}

export default App;
