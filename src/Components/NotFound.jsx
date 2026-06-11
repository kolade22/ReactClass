import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();
  const goBack = () => {
    navigate("/home");
  };
  // const hideNavbar = () => {
  //   const navbar = document.querySelector(".navbar");
  //   if (navbar) {
  //     navbar.style.display = "none";
  //   }
  // };
  // hideNavbar();
  return (
    <div>
      Page Not Found
      <p>404</p>
      <button onClick={goBack} className="btn btn-danger">
        Go Home
      </button>
    </div>
  );
};

export default NotFound;
