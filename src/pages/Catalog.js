// Catalog.js
import React from "react";
import colognes from "../data/colognes"; // Make sure this path is correct

export default function Catalog() {
  return (
    <div>
      <h2>Cologne Catalog</h2>
      <p>
        Explore our premium collection of men’s colognes. Each fragrance is crafted to 
        evoke sophistication, confidence, and style.
      </p>
      <div className="row mt-3">
        {colognes.map((c) => (
          <div key={c.id} className="col-md-4 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{c.name}</h5>
                <p>{c.description}</p>
                <p className="fw-bold">{c.price}</p>
                <button className="btn btn-primary mt-auto">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3">
        From fresh and citrusy to bold and woody, our catalog offers a scent for every occasion. 
        Browse, explore, and find the fragrance that matches your personality.
      </p>
    </div>
  );
}
