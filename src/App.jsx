import "./App.css";
import HabitList from "./components/HabitList";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import WeeklyActivity from "./components/weeklyActivity";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app">
      <Sidebar/>

      <main className="main-content">
        <Navbar/>

        <Dashboard/>
      </main>
    </div>
  );
}

export default App;