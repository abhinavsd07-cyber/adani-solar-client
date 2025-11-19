import React from 'react';
import { Card } from 'react-bootstrap';

const ProductCard = ({ item }) => {
  return (
    <Card className="card-surface h-100">
      {/* Product Image */}
      <Card.Img 
        variant="top" 
        src={item.image} 
        alt={item.name}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <Card.Body>
        <Card.Title className="mb-1">{item.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">
          {item.type} • {item.capacity}
        </Card.Subtitle>
        <Card.Text style={{ minHeight: 48 }}>
          {item.description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
