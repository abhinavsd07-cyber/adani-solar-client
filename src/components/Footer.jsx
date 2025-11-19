import React from 'react';
import { Container } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="footer-note">
      <Container className="container-sm">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'10px'}}>
          <div>© {new Date().getFullYear()} Solar Construction Pvt. Ltd.</div>
          <div style={{color:'#dbeafe'}}>Built with React + Vite • Demo CRUD</div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
