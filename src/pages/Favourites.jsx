import React, { useState } from "react";
import { ProductCard } from "../components/products";

const loadStoredFavourites = () => {
  try {
    const stored = localStorage.getItem("favourites");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Failed to read favourites:", error);
    return [];
  }
};

const Favourites = () => {
  const [favourites, setFavourites] = useState(loadStoredFavourites);

  const handleLike = (product) => {
    const productId = Number(product.productId ?? product.id);
    const exists = favourites.some(
      (item) => Number(item.productId ?? item.id) === productId,
    );

    const nextFavourites = exists
      ? favourites.filter(
          (item) => Number(item.productId ?? item.id) !== productId,
        )
      : [...favourites, { ...product, productId }];

    setFavourites(nextFavourites);
    localStorage.setItem("favourites", JSON.stringify(nextFavourites));
  };

  return (
    <div className="pt-[30px] flex flex-col pl-[31px] pr-[33px] bg-[#f4f6fb] min-h-screen dark:bg-slate-950">
      <h1 className="font-[700] text-[29.5px] tracking-[-0.2px] text-gray-900 dark:text-slate-100">
        Favourites
      </h1>
      <div className="mt-6">
        {favourites.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-7">
            {favourites.map((product) => (
              <ProductCard
                key={product.productId ?? product.id}
                name={product.name}
                price={product.price}
                rating={product.rating}
                reviews={product.reviews}
                images={product.images}
                isLiked
                onLike={() => handleLike(product)}
                slidesPerView={1}
                centerImages
              />
            ))}
          </div>
        ) : (
          <div className="rounded-[14px] bg-white p-6 text-[color:var(--color-text-body)] dark:bg-slate-900 dark:text-slate-100 dark:border dark:border-slate-700">
            <p className="text-base">No favourites yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favourites;

