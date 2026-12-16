
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./CustomerProductDetails.css";

function CustomerProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  // Get currently logged-in customer
  const customer = JSON.parse(
    sessionStorage.getItem("customer") || "null"
  );

  const userId = customer?.id;

  useEffect(() => {
    fetch(`/product-service/products/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Product not found");
        }
        return response.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => {
        console.error(err);
        setError("Unable to load product details.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const addToCart = async () => {
    if (!userId) {
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("/cart-service/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userId: userId,
          productId: product.id,
          quantity: 1,
          price: Number(product.price)
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Unable to add product to cart");
      }

      setCartMessage("Product added to cart successfully!");

    } catch (err) {
      console.error(err);
      setCartMessage(err.message || "Failed to add product. Please try again.");
    }
  };

  if (loading) {
    return <h3>Loading product details...</h3>;
  }

  if (error || !product) {
    return (
      <div className="details-error">
        <h2>{error || "Product not found"}</h2>
        <button onClick={() => navigate("/")}>
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="product-details-page">

      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        ← Back to Home
      </button>

      <div className="product-details-container">

        <div className="details-image-section">
          <img
            src={
              product.imageUrl ||
              "https://placehold.co/400x400?text=Product"
            }
            alt={product.name}
          />
        </div>

        <div className="details-info-section">

   <h1>
  {product.name
    ? product.name.charAt(0).toUpperCase() + product.name.slice(1)
    : ""}
</h1>

          <p className="details-description">
            {product.description}
          </p>

          <h2 className="details-price">
            ₹{Number(product.price).toFixed(2)}
          </h2>

          <p
  className={
    product.stockQuantity > 0
      ? "details-stock"
      : "details-out-stock"
  }
>
  {product.stockQuantity > 0
    ? `In Stock ${product.stockQuantity}`
    : "Currently unavailable"}
</p>


          <button
            className="details-cart-button"
            disabled={product.stockQuantity <= 0}
            onClick={addToCart}
          >
            Add to Cart
          </button>

          {cartMessage && <p>{cartMessage}</p>}

        </div>
      </div>
    </div>
  );
}

export default CustomerProductDetails;
