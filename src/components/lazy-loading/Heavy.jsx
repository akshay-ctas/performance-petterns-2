import React, { useMemo } from "react";

console.log("[Heavy module] module evaluated");

function generateBigData(count = 200000) {
  const arr = new Array(count);
  for (let i = 0; i < count; i++) {
    arr[i] = `user-${i}-${Math.random().toString(36).slice(2, 9)}`;
  }
  return arr;
}

const Heavy = () => {
  const data = useMemo(() => {
    console.log("Heavy generating big data");
    return generateBigData(2000);
  }, []);
  return (
    <div className="p-20">
      <h2>Heavy Component</h2>
      <p>Loaded heavy data length: {data.length}</p>
      <small>Check console: module evaluated and data generation logs.</small>
    </div>
  );
};

export default Heavy;
