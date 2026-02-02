import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Details = () => {
  const param = useParams();
  const [items, setItems] = useState({});

  const getsingle = async () => {
    const response = await fetch(
      `https://fakestoreapi.com/products/${param.id}`,
    );
    const data = await response.json();
    setItems(data);
    
  };
  useEffect(() => {
    getsingle();
  }, []);

  return <>
  <div className="row justify-content-center">
    <div className="col-md-8">
      <div className="card shadow-lg p-4 text-center">

        {/* Product Image */}
        <img
          src={items.image}
          className="img-fluid mb-4"
          style={{ maxHeight: "350px", objectFit: "contain" }}
          alt={items.title}
        />

        {/* Product Title */}
        <h1 className="fw-bold mb-3">{items.title}</h1>

        {/* Description */}
        <p className="text-muted">{items.description}</p>

        {/* Price */}
        <h3 className="text-success mb-4">${items.price}</h3>

        {/* Buy Button */}
        <button className="btn btn-primary btn-lg px-5">
          Buy Now
        </button>

      </div>
    </div>
  </div>

</>;
};

export default Details;
