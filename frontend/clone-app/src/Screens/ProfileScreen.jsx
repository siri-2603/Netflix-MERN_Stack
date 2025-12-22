import { Container, Row, Col, Card, Badge, Button } from "react-bootstrap";
import profilePic from '../assets/profile.jpg';
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const ProfileScreen = () => {
  const { userInfo } = useSelector((s) => s.auth);

  return (
    <div className="w-100 vh-100 pt-4" style={{backgroundColor:'#141414'}}>
    
      <Container style={{ maxWidth: '500px' }}>
        <Card className="bg-dark p-3 justify-content-center align-items-center">
          <Row className="align-items-center">
          
            <Col xs={12} md={4} className="text-center">
              <img src={profilePic} style={{width:'100px',borderRadius:'10px'}}/>
            </Col>
            
            <Col xs={12} md={8} className="text-white text-center">

              <div className="my-2">
                <span className="text-secondary fw-bold text-uppercase">Name:</span> {userInfo.name}
              </div>

              <div className="mb-2">
                <span className="text-secondary text-uppercase fw-bold">Email ID:</span> {userInfo.email}
              </div>

              <div className="mb-2">
                <span className="text-uppercase text-secondary fw-bold">ID:</span> {userInfo.id}
              </div>

              <div>
                   <span className="text-secondary fw-bold text-uppercase me-2">Plan:</span>
                   <span className="p-1 rounded bg-danger fs-6">STANDARD</span>
              </div>

            </Col>
          </Row>

          <Row className="mt-3">

            <Col>
            <Link to={'/update'}>
              <Button variant='success' className="text-left">
                Edit Profile
              </Button>
            </Link>
            </Col>

          </Row>

        </Card>
        
      </Container>

    </div>
  );
}

export default ProfileScreen;