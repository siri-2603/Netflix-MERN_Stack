import FormContainer from '../Components/FormContainer.jsx';
import { Form,FloatingLabel, Button } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import {useSelector,useDispatch} from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useUpdateMutation } from '../slices/userApiSlice.js';
import { setCredentials } from '../slices/authSlice.js';
import { Link } from 'react-router-dom';

const UpdateScreen = () => {
  const [name,setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const {userInfo} = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [updateApi,{isLoading}] = useUpdateMutation();

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    } else {
      setName(userInfo.name);
      setEmail(userInfo.email);
    }
  }, [userInfo, navigate]);
  
  const submitHandler = async (e) => {
    e.preventDefault();
    
    if(password || confirmPassword) {
      if(password !== confirmPassword) {
        toast.error("Passwords don't Match");
        return;
      }
    }
    
    try {
      const res = await updateApi({name,email,password}).unwrap();
      dispatch(setCredentials({ ...res }));
      toast.success('Details Updated Sucessfully');
      navigate('/profile')
    }
    catch(err) {
      toast.error(err?.data?.message || err.error);
    }
  }


  return(
    <div className="min-vh-100"
    style={{backgroundColor:'rgb(18,18,18)'}}>
    <FormContainer>
      <Form className='p-3 text-center text-white' onSubmit={submitHandler}>
        <h1>Update Profile</h1>

        <FloatingLabel controlId="nameInput"label="Your New Name" className="mb-3" data-bs-theme="dark">
          <Form.Control type="text" placeholder="Name" value={name} onChange={(e)=> setName(e.target.value)} className='shadow-none border-0'/>
        </FloatingLabel>

        <FloatingLabel controlId="EmailInput"label="New Email address" className="mb-3" data-bs-theme="dark">
          <Form.Control type="email" placeholder="name@example.com" value={email} onChange={(e)=> setEmail(e.target.value)} className='shadow-none border-0'/>
        </FloatingLabel>

        <FloatingLabel controlId="Password" label=" New Password" className='mb-3' data-bs-theme="dark">
          <Form.Control type="password" placeholder="Password" value={password} onChange={(e)=> setPassword(e.target.value)} className='shadow-none border-0'/>
        </FloatingLabel>

        <FloatingLabel controlId="confirmPassword" label="New Confirm Password" className='mb-3' data-bs-theme="dark">
          <Form.Control type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e)=> setConfirmPassword(e.target.value)} className='shadow-none border-0'/>
        </FloatingLabel>
        
        <div className='d-flex justify-content-between'>
          <Link to={'/profile'}>
            <Button  variant="secondary" className='mb-3' type='button' disabled={isLoading}>
              Go Back
            </Button>
          </Link>
          
          <Button  variant="danger" className='mb-3' type='submit' disabled={isLoading}>
            {isLoading ? 'Loading...' : 'Submit'}
          </Button>
        </div>

      </Form>
    </FormContainer>
    </div>
  );
};

export default UpdateScreen;