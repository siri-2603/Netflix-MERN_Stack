import { Container, Nav, Navbar, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useSelector } from 'react-redux'; 
import Collapse from './Collapse.jsx';
import { IoSearch } from "react-icons/io5";
import { MdHomeFilled } from "react-icons/md";
import { PiListHeartFill } from "react-icons/pi";
import { useState } from 'react';


function Header() {

  const [expanded,setExpanded] = useState(false);
  const { userInfo } = useSelector((state) => state.auth);

  const handleExpand = () => {
    setExpanded(false);
  }

  return (
    <Navbar expand="lg" variant="dark" className="bg-black" sticky="top" expanded={expanded} onToggle={() => setExpanded(!expanded)}>
      <Container>

        <LinkContainer to={'/'} onClick={handleExpand}>
          <Navbar.Brand>
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" 
              alt="Netflix"
              style={{ width: '100px' }} 
            />
          </Navbar.Brand>
        </LinkContainer>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          
          <Nav className="ms-auto align-items-center gap-3">

            <LinkContainer to={'/'} onClick={handleExpand}>
              <Nav.Link className='text-white'><MdHomeFilled/> Home</Nav.Link>
            </LinkContainer>

            <LinkContainer to={'/search'} onClick={handleExpand}>
              <Nav.Link className='text-white'><IoSearch/> Search</Nav.Link>
            </LinkContainer>
            
            <LinkContainer to={'/watch'} onClick={handleExpand}>
              <Nav.Link className='text-white'><PiListHeartFill/> Watchlist</Nav.Link>
            </LinkContainer>

            {userInfo ? (
              <Collapse handleExpand={handleExpand}/>
            ) : (
              <LinkContainer to={'/login'} onClick={handleExpand}>
                 <Button variant="danger" size="sm" className="px-3">Sign In</Button>
              </LinkContainer>
            )}

          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default Header;