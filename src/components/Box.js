import { useState } from "react";

function Box({ id, onRemove }) {
  const [isRed, setIsRed] = useState(false);

  const handleMouseLeave = () => {
    setIsRed(false);
    setTimeout(() => onRemove(id), 250);
  };

  return (
    <div
      className={`box ${isRed ? "red" : ""}`}
      onMouseEnter={() => setIsRed(true)}
      onMouseLeave={handleMouseLeave}
    >
      {id}
    </div>
  );
}

export default Box;