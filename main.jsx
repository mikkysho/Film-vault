import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
// import App from './App.jsx'
import StarRating from "./StarRating";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <StarRating messages={["terrible", "Bad", "Okay", "Good", "Excellent"]} />
    <StarRating size={24} color="red" default={3}/>
  </StrictMode>
);
