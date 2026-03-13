import React, { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import { ProductCard, ProductsBanner } from "../components/products";

const bannerSlides = [
  {
    dateRange: "September 12–22",
    titleLines: ["Enjoy free home delivery in this summer"],
    subtitle: "Designer Dresses - Pick from trendy Designer Dress.",
    buttonText: "Get Started",
  },
  {
    dateRange: "September 11–22",
    titleLines: ["Enjoy free home delivery in this summer"],
    subtitle: "Designer Dresses - Pick from trendy Designer Dress.",
    buttonText: "Get Started",
  },
];

const products = [
  {
    id: 1,
    name: "Apple Watch Series 4",
    price: 120,
    rating: 4,
    reviews: 131,
    images: ["/images/watch.jpeg", "/images/watch.jpeg"],
  },
  {
    id: 2,
    name: "Apple Watch Series 5",
    price: 150,
    rating: 5,
    reviews: 98,
    images: ["/images/watch.jpeg", "/images/watch.jpeg"],
  },
  {
    id: 3,
    name: "Apple Watch Series 5",
    price: 150,
    rating: 5,
    reviews: 98,
    images: ["/images/watch.jpeg", "/images/watch.jpeg"],
  },
];

const loadStoredFavourites = () => {
  try {
    const stored = localStorage.getItem("favourites");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to read favourites:", error);
    return [];
  }
};

const persistFavourites = (nextFavourites) => {
  localStorage.setItem("favourites", JSON.stringify(nextFavourites));
};

const Products = () => {
  const [favourites, setFavourites] = useState(loadStoredFavourites);

  const handleLike = (product) => {
    const productId = Number(product.id);
    const exists = favourites.some(
      (item) => Number(item.productId) === productId,
    );

    const nextFavourites = exists
      ? favourites.filter((item) => Number(item.productId) !== productId)
      : [
          ...favourites,
          {
            productId,
            name: product.name,
            price: product.price,
            rating: product.rating,
            reviews: product.reviews,
            images: product.images,
          },
        ];

    setFavourites(nextFavourites);
    persistFavourites(nextFavourites);
  };

  return (
    <div className="mt-4 sm:mt-6 lg:mt-[30px] px-4 sm:px-6 lg:px-[30px] bg-gray-100 min-h-screen pb-8 dark:bg-slate-950 [--base-color:#e5e7eb] [--highlight-color:#f3f4f6] dark:[--base-color:#1f2937] dark:[--highlight-color:#334155]">
      <h2 className="text-2xl sm:text-[28px] lg:text-[32px] font-bold text-gray-800 mb-4 dark:text-slate-100">
        Products
      </h2>

      <ProductsBanner slides={bannerSlides} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7 mt-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            rating={product.rating}
            reviews={product.reviews}
            images={product.images}
            isLiked={favourites.some(
              (item) => Number(item.productId) === Number(product.id),
            )}
            onLike={() => handleLike(product)}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
