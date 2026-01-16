import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/home';
import Header from './layout/header/header';
import Category from './pages/category';
import Product from './pages/product';
import NotFound from './layout/notFound/notFound';
import Brand from './pages/brand';
import Buy from './pages/buy';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/category/:category' element={<Category/>}/>
      <Route path='/brands/:brand' element={<Brand/>}/>
      <Route path='/product/:productID' element={<Product/>}/>
      <Route path='/product/:productID/purchase' element={<Buy/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
  );
}

export default App;
