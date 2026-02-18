import { useState } from "react";
import { getUserLocation } from "../api/locationApi";

function Checkout() {
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);

  const detectLocation = async () => {
    try {
      setLoading(true);
      const address = await getUserLocation();
      setLocation(address);
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Checkout</h3>

      <button
        className="btn btn-info mt-2"
        onClick={detectLocation}
        disabled={loading}
      >
        {loading ? "Detecting..." : "Detect Delivery Location"}
      </button>

      {location && (
        <div className="alert alert-success mt-3">
          <strong>Delivery Address:</strong>
          <br />
          {location}
        </div>
      )}

      <button className="btn btn-success mt-3">
        Place Order
      </button>
    </div>
  );
}

export default Checkout;
