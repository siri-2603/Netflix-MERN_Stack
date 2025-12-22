
import { Container,Row,Col } from "react-bootstrap";

const FormContainer = ({children}) => {
  return (
    <div className="p-3">
        <Container>
          <Row className="justify-content-center p-3">
            <Col md={6} xs={12}>
              {children}
            </Col>
          </Row>
        </Container>
    </div>
    
  );
}

export default FormContainer;