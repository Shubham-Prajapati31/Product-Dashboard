import React, { useState, useMemo } from 'react';

const formatCurrency = (amount) => {
  if (!amount) return "N/A";
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

const getStatusBadgeStyle = (status) => {
  let color = "var(--danger-color)";
  let bg = "rgba(238, 93, 80, 0.1)"; 
  
  if (status === "In Stock") {
    color = "var(--success-color)"; 
    bg = "rgba(1, 181, 116, 0.1)";
  } else if (status === "Low Stock") {
    color = "var(--warning-color)"; 
    bg = "rgba(255, 206, 32, 0.1)";
  }
  
  return { color, backgroundColor: bg };
};

const ProductTable = ({ products }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedProducts = useMemo(() => {
    let sortableProducts = [...products];
    if (sortConfig.key !== null) {
      sortableProducts.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableProducts;
  }, [products, sortConfig]);

  if (products.length === 0) {
    return <div className="no-data">No products found matching your search.</div>;
  }

  const getSortIndicator = (key) => {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
    }
    return '';
  };

  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Title</th>
            <th onClick={() => handleSort('price')} style={{ cursor: 'pointer' }}>
              Price{getSortIndicator('price')}
            </th>
            <th>Discounted Price</th>
            <th onClick={() => handleSort('rating')} style={{ cursor: 'pointer' }}>
              Rating{getSortIndicator('rating')}
            </th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sortedProducts.map((product) => {
            const status = product.availabilityStatus || product.productStatus || (product.stock > 0 ? (product.stock < 10 ? 'Low Stock' : 'In Stock') : 'Out of Stock');
            
            return (
              <tr key={product.id || product.title}>
                <td>
                  <div className="product-title-cell">
                    {product.thumbnail && <img src={product.thumbnail} alt={product.title} className="product-thumbnail" />}
                    <span>{product.title}</span>
                  </div>
                </td>
                <td>{formatCurrency(product.price)}</td>
                <td className="discounted-price">
                  {product.discountedPrice ? formatCurrency(product.discountedPrice) : "N/A"}
                </td>
                <td>
                  <div className="rating-cell">
                    ⭐ {product.rating}
                  </div>
                </td>
                <td>{product.stock}</td>
                <td>
                  <span className="status-badge" style={getStatusBadgeStyle(status)}>
                    {status}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
