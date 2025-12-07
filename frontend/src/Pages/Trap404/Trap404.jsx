import { useEffect } from "react";

const Trap404 = () => {
  useEffect(() => {
    // Dispatch a custom event to Tracker every time this page loads
    window.dispatchEvent(new Event("tracker-404"));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
};

export default Trap404;
