import React from "react";
import { Input } from "../components/common";

const ProductStock = () => {
  return (
    <div className="pt-[30px] flex flex-col pl-[31px] pr-[33px] bg-[#f4f6fb] min-h-screen dark:bg-slate-950">
      <div className="flex justify-between items-center">
        <h1 className="font-[700] text-[29.5px] tracking-[-0.2px] text-gray-900 dark:text-slate-100">
          Product Stock
        </h1>
        <Input
          startIcon="search"
          divClassName="w-[253px] h-[38px] !rounded-[19px]"
          placeholder="Search product name"
        />
      </div>
      <div>
        
      </div>
    </div>
  );
};

export default ProductStock;
