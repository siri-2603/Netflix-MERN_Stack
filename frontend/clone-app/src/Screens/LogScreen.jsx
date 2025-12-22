import { Link } from 'react-router-dom';
import FormContainer from '../Components/FormContainer.jsx';
import { Form,FloatingLabel, Button } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector,useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { useLoginMutation } from '../slices/userApiSlice.js';
import { setCredentials } from '../slices/authSlice.js';

const LogScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const {userInfo} = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [login,{isLoading}] = useLoginMutation();

  useEffect(() => {
    if(userInfo) {
      navigate('/');
    }
  },[userInfo,navigate])
  
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await login({email,password}).unwrap();
      dispatch(setCredentials({...res}));
      toast.success('Log In Sucess')
    }
    catch(err) {
      toast.error(err?.data?.message || err.error)
    }
  }

  return(
    <div 
      className="min-vh-100" 
      style={{ 
        backgroundColor: 'rgb(18,18,18)',
      }}
    >
    <FormContainer>
      <Form className='p-3 text-center text-white' onSubmit={submitHandler}>
        <h1>Welcome back! Joining Netflix is easy.</h1>
        <p>Sign in and you will be watching in no time.</p>

        <FloatingLabel controlId="EmailInput"label="Email address" className="mb-3" data-bs-theme="dark">
          <Form.Control type="email" placeholder="name@example.com" value={email} onChange={(e)=> setEmail(e.target.value)}
          className='shadow-none border-0'/>
        </FloatingLabel>

        <FloatingLabel controlId="Password" label="Password" className='mb-3' data-bs-theme="dark">
          <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)}
          className='shadow-none border-0'/>
        </FloatingLabel>

        <Button  variant="danger" className='mb-3' type='submit' disabled={isLoading}>
          {isLoading ? 'Loading...' : 'Sign In'}
        </Button>

        <p>New to Netflix? <Link to='/register' style={{color:'White',fontWeight:'bold'}}>Sign Up now</Link></p>

      </Form>
    </FormContainer>
    </div>
  );
};

export default LogScreen;