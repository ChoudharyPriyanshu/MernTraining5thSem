import { useState , useEffect  } from 'react'
import axios from 'axios';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const [products, setProducts] = useState([]);
 useEffect(() => {
  const fetchData = async ()=>{
    const response =  await axios.get('http://localhost:3000/api/products');
    setProducts(response.data);
    console.log(response.data);

  }
  fetchData();
 }, []);

  return (
     <div>
      <h2>WELCOME</h2>
      {
        products.map((product)=>(
          <div>
            <h3>{product.title}</h3>
            <img src={product.image} alt={product.title} style={{width:'100px', height:'100px'}}/>
          </div>
        ))
      }
    </div>
  
  )
}

export default App
