import React from "react";
import "./NotFoundPage.css";

const NotFoundPage = () => {
  return (
    <div className="not-found-container">
      <h1>404</h1>
      <p>Page not found</p>
      <button onClick={() => window.location.href = "/"}>
        Back to Homepage
      </button>
    </div>
  );
};

export default NotFoundPage;
