import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#141414', color: '#808080' }} className="py-4">
      <Container>
        <Row className="text-center align-items-center justify-content-center">
          <Col md={12}>
            <p className="mb-2">
              &copy; {new Date().getFullYear()} Netflix Clone. Built for educational purposes.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;