import React, { useEffect, useState } from "react";
import firedb from "../../Firebase";
import "./Courts.css";

function Courts() {
  const [courts, setCourts] = useState([]);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    firedb.child("Courts").on("value", (snapshot) => {
      const data = snapshot.val();
      let list = [];

      for (let id in data) {
        list.push({ id, ...data[id] });
      }

      setCourts(list);
    });
  }, []);

  const addToCart = (court) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(court);
    localStorage.setItem("cart", JSON.stringify(cart));

    setAddedId(court.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <div className="courts-page">
      <div className="courts-header">
        <h2>
          Available <span>Courts</span>
        </h2>
        <p>Select your preferred indoor court and add it to your booking cart.</p>
      </div>

      {courts.length === 0 ? (
        <p className="no-courts-msg">Loading available courts...</p>
      ) : (
        <div className="courts-grid">
          {courts.map((court) => (
            <div className="court-card" key={court.id}>
              <div className="court-img-wrapper">
                <img src={court.img} alt={court.name} />
                <span className="price-badge">₹{court.price} / month</span>
              </div>

              <div className="court-details">
                <h3>{court.name}</h3>
                <p>₹{court.price}</p>

                <button
                  type="button"
                  className={addedId === court.id ? "added" : ""}
                  onClick={() => addToCart(court)}
                >
                  {addedId === court.id ? "Added to Cart ✓" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Courts;