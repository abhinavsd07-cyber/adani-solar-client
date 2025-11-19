import React, { useEffect, useState } from 'react';
import axiosConfig from '../api/axiosConfig';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  useEffect(()=>{ fetch(); }, []);

  const fetch = async ()=> {
    try {
      const res = await axiosConfig.get('/products');
      setProducts(res.data || []);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="section">
      <div className="container-sm">
        <h2 className="section-title">Products</h2>
        <div style={{marginTop:12, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:20}}>
          {products.length===0 && <div className="card-surface p-4">No products yet.</div>}
          {products.map(p => (
            <ProductCard key={p.id} item={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;
