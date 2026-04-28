import React, { useState, useMemo } from 'react';
import SummaryCards from './SummaryCards';
import SearchBar from './SearchBar';
import ProductTable from './ProductTable';

const Dashboard = ({ products }) => {
  const [searchTerm, setSearchTerm] = useState('');


  const summaryData = useMemo(() => {
    if (!products.length) return { totalProducts: 0, averagePrice: 0, averageRating: 0, lowStockItems: 0 };
    
    const totalProducts = products.length;
    const avgPrice = products.reduce((acc, p) => acc + p.price, 0) / totalProducts;
    const avgRating = products.reduce((acc, p) => acc + p.rating, 0) / totalProducts;
    const lowStockItems = products.filter(p => p.stock < 10).length; // Considering < 10 as low stock

    return { totalProducts, averagePrice: avgPrice, averageRating: avgRating, lowStockItems };
  }, [products]);


  const filteredProducts = useMemo(() => {
    return products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [products, searchTerm]);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Product Overview</h1>
        <p className="subtitle">Manage and track your inventory in real-time</p>
      </header>
      
      <SummaryCards {...summaryData} />
      
      <div className="dashboard-content">
        <div className="table-header">
          <h2>Product List</h2>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
        <ProductTable products={filteredProducts} />
      </div>
    </div>
  );
};

export default Dashboard;
