import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const Home = () => {
  const [products, setproducts] = useState([]);

  const getdata = async () => {
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();
    setproducts(data);
    console.log(data);
  };
useEffect(()=>{getdata()},[])
  return (
    <>
    <h1 className="text-center my-3 fw-bold ">Fake Store</h1>
      
      <div className="row">
        {products.map((el, idx) => {
          return (
            <div key={idx} className="col-md-4 mb-2">
              <div className="card">
                <img src={el.image} class="card-img-top" alt="..." style={{height:"150px",objectFit:"cover"}} />
                <div className="card-body">
                  <h5 className="card-title text-truncate">{el.title}</h5>
                  <h5 className="card-title ">Price: ${el.price}</h5>
                  
                  <Link to={`/details/${idx}`} className="btn btn-primary">
                    view details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Home;
