import Sidebar from "./components/sidebar";
import Navbar from "./components/navbar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Navbar />
      </div>
    </div>
  );
}

export default App;