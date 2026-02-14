import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/Listtask";

function App() {
  return (
    <div>
      <h1>Redux ToDo App</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
