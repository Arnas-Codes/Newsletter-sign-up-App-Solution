import React from "react";
import Form from "./Components/Form.jsx";
import Success from "./Components/Success.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <Router>
      <div className=" w-screen flex items-center justify-center min-[900px]:bg-blue-700 min-[900px]:h-screen ">
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/success" element={<Success />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
