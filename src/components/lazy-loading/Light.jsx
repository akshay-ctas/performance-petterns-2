import React from "react";

const Light = () => {
  console.log(`Light renderd`);

  return (
    <div className="p-20">
      <h2>Light Components</h2>
      <p>This component is small and always include in the initial bunddle</p>
    </div>
  );
};

export default Light;
