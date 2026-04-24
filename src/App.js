import './App.css';
import  "bootstrap/dist/css/bootstrap.css";
import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproducts from './components/Getproducts';
import Addproduct from './components/Addproduct';
import Makepayment from './components/Makepayment'




function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header ">
        <h1 className='text-success'>Sokogarden - Buy & Sell Online</h1>
         
      </header>

      {/* navigation links  */}
      <nav className='m-4'>

      <Link to="/" className='btn btn-dark mx-2'>Home</Link> |
      <Link to="/addproduct" className='btn btn-dark mx-2'>Add Product</Link> |
      <Link to="/signup" className='btn btn-dark mx-2'>Sign up</Link>|
      <Link to="/signin" className='btn btn-dark mx-2'>sign in</Link>
      
      

      </nav>

      {/* Routes */}
      <Routes>
        {/* home or default page load when app opens  */}
        <Route path='/' element={<Getproducts/>}/>
        <Route  path='/addproduct' element={<Addproduct/>}/>
        <Route path='/signup' element={<Signup/>}/> 
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/makepayment' element={<Makepayment />} />
        
      </Routes>
      
        
      
    </div>

    </BrowserRouter>
  );
}

export default App;
