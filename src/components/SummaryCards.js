import React from 'react';

const SummaryCards = ({ totalProducts, averagePrice, averageRating, lowStockItems }) => {
  return (
    <div className="summary-cards">
      <div className="card">
        <div className="card-icon blue">📦</div>
        <div className="card-content">
          <p className="card-label">Total Products</p>
          <h3 className="card-value">{totalProducts}</h3>
        </div>
      </div>
      <div className="card">
        <div className="card-icon green">💰</div>
        <div className="card-content">
          <p className="card-label">Average Price</p>
          <h3 className="card-value">
            {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(averagePrice)}
          </h3>
        </div>
      </div>
      <div className="card">
        <div className="card-icon yellow">⭐</div>
        <div className="card-content">
          <p className="card-label">Average Rating</p>
          <h3 className="card-value">{averageRating.toFixed(1)}</h3>
        </div>
      </div>
      <div className="card">
        <div className="card-icon red">⚠️</div>
        <div className="card-content">
          <p className="card-label">Low Stock Items</p>
          <h3 className="card-value">{lowStockItems}</h3>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
