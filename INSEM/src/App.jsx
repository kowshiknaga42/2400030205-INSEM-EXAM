import React from "react";

function Welcome(props) {
  return <h2>Welcome, {props.name}!</h2>;
}

function App() {
  return (
    <div>
      <Welcome name="Deepak" />
      <Welcome name="Aditya" />
      <Welcome name="Sathwik" />
    </div>
  );
}

export default App;
