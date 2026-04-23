import { useState } from "react";
import Box from "./components/Box";
import "./App.css";

function App() {
  const [boxes, setBoxes] = useState([1, 2, 3, 4, 5]);

  const removeBox = (id) => {
    setBoxes(prev => prev.filter(boxId => boxId !== id));
  };

  return (
    <div className="App">
      <h2>Meri McGinnis | Uniquename: meriryan</h2>
      <div id="box-container">
        {boxes.map(id => (
          <Box key={id} id={id} onRemove={removeBox} />
        ))}
      </div>
    </div>
  );
}

export default App;