import { Link } from 'react-router-dom';
import FormContainer from '../Components/FormContainer.jsx';
import { Form,FloatingLabel, Button } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import {useSelector,useDispatch} from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useRegisterMutation } from '../slices/userApiSlice.js';
import { setCredentials } from '../slices/authSlice.js';
import BackPic from '../assets/sign_up.jpeg'

const RegisterScreen = () => {
  const [name,setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const {userInfo} = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [register,{isLoading}] = useRegisterMutation();

  useEffect(() => {
    if(userInfo) {
      navigate('/');
    }
  },[userInfo,navigate])
  
  const submitHandler = async (e) => {
    e.preventDefault();
    
    if(password !== confirmPassword) {
      toast.error("Passwords don't Match");
      return;
    }

    try {
      const res = await register({name,email,password}).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success('Logged in successfully');
    }
    catch(err) {
      toast.error(err?.data?.message || err.error);
    }
  }

  return(
    <div style={{
    backgroundImage: `url(${BackPic})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',            
    backgroundPosition: 'center',       
    minHeight: '100vh',
}}>
      <FormContainer>
        <Form className='p-3 text-center text-white' onSubmit={submitHandler}>
          
          <h1>Unlimited movies, shows, and more</h1>
          <p>Ready to watch? Enter your email to create or restart your membership.</p>
          

          <FloatingLabel controlId="nameInput" label="Your Name" className="mb-3"
            data-bs-theme="dark">
            <Form.Control className='border-0 shadow-none' type="text" placeholder="Name" value={name} onChange={(e)=> setName(e.target.value)}/>
          </FloatingLabel>

          <FloatingLabel controlId="EmailInput"label="Email address" className="mb-3" data-bs-theme="dark">
            <Form.Control className='border-0 shadow-none' type="email" placeholder="name@example.com" value={email} onChange={(e)=> setEmail(e.target.value)}/>
          </FloatingLabel>

          <FloatingLabel controlId="Password" label="Password" className='mb-3' data-bs-theme="dark">
            <Form.Control className='border-0 shadow-none' type="password" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)}/>
          </FloatingLabel>

          <FloatingLabel controlId="confirmPassword" label="Confirm Password" className='mb-3' data-bs-theme="dark">
            <Form.Control className='border-0 shadow-none' type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e)=> setConfirmPassword(e.target.value)}/>
          </FloatingLabel>

          <Button  variant="danger" className='mb-3' type='submit' disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Sign Up'}
          </Button>

          <p>Already Have an Account? <Link to='/login'style={{color:'White',fontWeight:'bold'}}>Log In</Link></p>

        </Form>
      </FormContainer>
    </div>
  );
};

export default RegisterScreen;