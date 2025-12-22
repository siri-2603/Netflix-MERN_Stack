import { Outlet } from "react-router-dom";
import Header from './Components/Header.jsx'
import { ToastContainer } from "react-toastify";
import Footer from "./Components/Footer.jsx";

function App() {
  return (
    <>
      <Header/>
      <Outlet />
      <Footer/>
      <ToastContainer 
        autoClose={1000}
        hideProgressBar={true}
        theme="dark"
      />
    </>
  )
}

export default App
