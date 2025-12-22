
import { createRoot } from 'react-dom/client'
import './index.css';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import {createBrowserRouter,createRoutesFromElements, Route,RouterProvider} from 'react-router-dom';
import RegisterScreen from './Screens/RegisterScreen.jsx';
import LogScreen from './Screens/LogScreen.jsx';
import HomeScreen from './Screens/HomeScreen.jsx';
import store from './store.js';
import { Provider } from 'react-redux';
import PrivateRouter from './Components/PrivateRouter.jsx';
import ProfileScreen from './Screens/ProfileScreen.jsx';
import UpdateScreen from './Screens/UpdateScreen.jsx';
import WatchScreen from './Screens/WatchScreen.jsx';
import SearchScreen from './Screens/SearchScreen.jsx';
import NotFound from './Screens/NotFound.jsx';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      {/* Public Routes */}
      <Route index={true} path='/' element={<HomeScreen/>} />
      <Route path='/register' element={<RegisterScreen/>}/>
      <Route path='/login' element={<LogScreen/>}/>
      <Route path='search' element={<SearchScreen/>}/>

      {/*Private Routes*/}
      <Route path="" element={<PrivateRouter/>}>
        <Route path="/profile" element={<ProfileScreen/>}></Route>
        <Route path="/update" element={<UpdateScreen/>}/>
        <Route path="/watch" element={<WatchScreen/>}/>
      </Route>

      <Route path='*' element={<NotFound/>}/>

    </Route>
  )
)


createRoot(document.getElementById('root')).render(
  <Provider store={store}>
      <RouterProvider router={router}/>
  </Provider>
)
