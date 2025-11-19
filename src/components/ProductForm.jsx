import React, { useState, useEffect } from "react";
import { Form, Button } from "react-bootstrap";

const ProductForm = ({ initial, onSubmit, onCancel }) => {
  const [form, setForm] = useState({
    name: "",
    type: "",
    capacity: "",
    description: "",
    image: ""
  });

  useEffect(() => {
    if (initial) setForm(initial);
  }, [initial]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // For update, include ID
    if (initial) {
      onSubmit({ ...form, id: initial.id });
    } else {
      onSubmit(form);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Label>Name</Form.Label>
        <Form.Control name="name" value={form.name} onChange={handleChange} required />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Type</Form.Label>
        <Form.Control name="type" value={form.type} onChange={handleChange} required />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Capacity</Form.Label>
        <Form.Control name="capacity" value={form.capacity} onChange={handleChange} required />
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label>Description</Form.Label>
        <Form.Control
          name="description"
          value={form.description}
          onChange={handleChange}
          as="textarea"
          rows={3}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Image URL</Form.Label>
        <Form.Control name="image" value={form.image} onChange={handleChange} required />
      </Form.Group>

      <div className="d-flex justify-content-end gap-2">
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="primary" type="submit">
          {initial ? "Update" : "Add"}
        </Button>
      </div>
    </Form>
  );
};

export default ProductForm;
