import axios from "axios";
import React, { useEffect, useState } from "react";
import HorSlider from "./HorSlider";

const ShopBy = ({ filter, title }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const topBrands = ["adidas", "nike"];

    const fetchData = async () => {
      try {
        const endpoint = filter === "topBrands"
          ? `${import.meta.env.VITE_BASE_URL}/api/`
          : `${import.meta.env.VITE_BASE_URL}/api/filter/${filter}`;
        const res = await axios.get(endpoint);

        if (isMounted) {
          const data = Array.isArray(res.data) ? res.data : [];
          const nextProducts = filter === "topBrands"
            ? data
                .filter((product) => topBrands.includes(product.brand?.toLowerCase()))
                .sort((a, b) => {
                  const brandOrder = topBrands.indexOf(a.brand?.toLowerCase()) - topBrands.indexOf(b.brand?.toLowerCase());
                  if (brandOrder !== 0) {
                    return brandOrder;
                  }

                  return Number(b.reviews || 0) - Number(a.reviews || 0);
                })
                .slice(0, 12)
            : data;

          setProducts(nextProducts);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          console.error(`Error while fetching products: ${err.message}`);
          setError(err);
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, [filter]);

  return (
    <>
      <div className="mt-10 mb-2 text-2xl">{title}</div>
      <div className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">
        {loading && <p>Loading...</p>}
        {error && <p>Error while fetching: {error.message}</p>}

        <div className="flex flex-nowrap space-x-4">
          {/* Ensure products is always an array */}
          {(Array.isArray(products) ? products : []).map((elem) => (
            <HorSlider
              product={elem}
              key={elem._id || elem.id} // fallback if _id is missing
              className="inline-block"
              home={true}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopBy;
