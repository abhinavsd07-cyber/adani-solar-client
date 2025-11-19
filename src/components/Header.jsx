import React from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <Navbar  sticky="top" style={{backgroundColor:"rgba(4, 16, 40, 1)"}}>
      <Container>
        <Navbar.Brand as={Link} to="/"><img src="https://solaraceenergy.com/wp-content/uploads/2024/12/Adani-Solar-Logo_Four-Colour-Wd-1024x388.png" alt=""  style={{height:"100px"}}/></Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="fs-5 text-light me-3">Home</Nav.Link>
            <Nav.Link as={Link} to="/products"className="fs-5 text-light me-3">Products</Nav.Link>
            <Nav.Link as={Link} to="/admin/products"className="fs-5 text-light">Admin</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
