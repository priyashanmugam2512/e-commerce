import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Head from './Components/Head';
import Home from './Components/Home';
import Login from './Components/Login';
import Register from './Components/register';
import './External.css'
import Plp from './Components/plp';
import Plp1 from './Components/Plp1';
import Pdp from './Components/Pdp';
import Carts from './Components/Carts';
import Whislist from './Components/Whislist';
function App() {
  return (
   <>
    <BrowserRouter>
      <Routes>
        <Route  path="/" element={<Home/>}/>
        <Route path="/login"  element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/electronic" element={<Plp1/>}/>
        <Route path="/accessories" element={<Plp1/>}/>
        <Route path="/headphones" element={<Plp1/>}/>
        <Route path="/tv" element={<Plp1/>}/>
        <Route path="/mobiles" element={<Plp1/>}/>
        <Route path="/batteries" element={<Plp1/>}/>
        <Route path="/cables" element={<Plp1/>}/>
        <Route path='/products/:p_id' element={<Pdp/>}/>
        <Route path="/cart" element={<Carts/>}/>
        <Route path="/plp" element={<Plp/>}/>
        <Route path="/Whislist" element={<Whislist />} />
      </Routes>

    </BrowserRouter>
   </>
  );
}

export default App;
