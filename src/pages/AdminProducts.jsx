import React, { useEffect, useState } from "react";
import { Container, Table, Button, Modal } from "react-bootstrap";
import axiosConfig from "../api/axiosConfig";
import ProductForm from "../components/ProductForm";
import Swal from "sweetalert2";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Fetch products
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axiosConfig.get("/products");
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // Add product
  const handleAdd = async (product) => {
    try {
      await axiosConfig.post("/products", product);
      Swal.fire("Success", "Product added successfully!", "success");

      setShowAddModal(false);
      fetchProducts();
    } catch (err) {
      Swal.fire("Error", "Unable to add product", "error");
    }
  };

  // Update product
  const handleUpdate = async (product) => {
    try {
      await axiosConfig.put(`/products/${product.id}`, product);
      Swal.fire("Updated", "Product updated successfully!", "success");

      setEditing(null);
      fetchProducts();
    } catch (err) {
      Swal.fire("Error", "Unable to update product", "error");
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete Product?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
    });

    if (result.isConfirmed) {
      try {
        await axiosConfig.delete(`/products/${id}`);
        Swal.fire("Deleted", "Product removed!", "success");
        fetchProducts();
      } catch (err) {
        Swal.fire("Error", "Unable to delete product", "error");
      }
    }
  };

  return (
    <Container className="container-sm section">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Admin — Products</h3>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          Add Product
        </Button>
      </div>

      <Table bordered hover responsive className="card-surface">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Type</th>
            <th>Capacity</th>
            <th>Description</th>
            <th style={{ width: 150 }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan="7" className="text-center p-4">
                No products found
              </td>
            </tr>
          )}

          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>

              <td>
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width: 60,
                    height: 60,
                    objectFit: "cover",
                    borderRadius: 4,
                  }}
                />
              </td>

              <td>{p.name}</td>
              <td>{p.type}</td>
              <td>{p.capacity}</td>
              <td style={{ maxWidth: 300 }}>{p.description}</td>

              <td>
                <Button
                  size="sm"
                  variant="outline-primary"
                  className="me-2"
                  onClick={() => setEditing(p)}
                >
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="outline-danger"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Add Modal */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <ProductForm
            onSubmit={handleAdd}
            onCancel={() => setShowAddModal(false)}
          />
        </Modal.Body>
      </Modal>

      {/* Edit Modal */}
      <Modal show={!!editing} onHide={() => setEditing(null)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {editing && (
            <ProductForm
              initial={editing}
              onSubmit={handleUpdate}
              onCancel={() => setEditing(null)}
            />
          )}
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default AdminProducts;
