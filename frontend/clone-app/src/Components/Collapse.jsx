import { Navbar, Nav, NavDropdown, Spinner } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useLogoutMutation } from '../slices/userApiSlice.js';
import { useSelector,useDispatch } from 'react-redux';
import { logout } from '../slices/authSlice.js';
import { useNavigate } from 'react-router-dom';
import { apiSlice } from '../slices/apiSlice.js';

const Collapse = () => {
  const [logoutApiCall, { isLoading }] = useLogoutMutation();
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {userInfo} = useSelector((s)=>s.auth);

  const handleLogout = async () => {
    try {
      await logoutApiCall().unwrap();
      dispatch(logout());
      dispatch(apiSlice.util.resetApiState())
      navigate('/login');             
    } catch (err) {
      console.log(err);
    }
  }

  return(
    <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="ms-auto align-items-center">

        <NavDropdown title={userInfo?.name || 'User'} id="username" align="end" menuVariant="dark">
          
          <LinkContainer to={'/profile'}>
            <NavDropdown.Item>Profile</NavDropdown.Item>
          </LinkContainer>

          <LinkContainer to={'/update'}>
            <NavDropdown.Item>Update Profile</NavDropdown.Item>
          </LinkContainer>

          <NavDropdown.Divider />

          <NavDropdown.Item onClick={handleLogout}>
            Log Out {isLoading && <Spinner size="sm"/>}
          </NavDropdown.Item>

        </NavDropdown>

      </Nav>
    </Navbar.Collapse>
  );
} 

export default Collapse;