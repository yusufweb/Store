"use client";

import React from "react";
import { ProductCategoryProps } from "@/interfaces";
import useSWR from "swr";
import Image from "next/image";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) {
    const error = new Error(
      "An error occurred while fetching the data."
    ) as Error & { info?: any; status?: number };
    error.info = await res.json();
    error.status = res.status;
    throw error;
  }
  return res.json();
};

const ProductCategory: React.FC = () => {
  const router = useRouter();
  const { data, error } = useSWR<ProductCategoryProps[]>(
    "/api/category/categories",
    fetcher
  );

  const Fomated_data = data ? data.slice(1, 5) : [];

  return (
    <section className="bg-white py-10">
      <h2 className="text-2xl text-center mb-5">Browse By Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 px-2 lg:px-10 md:px-10 lg:w-[70%] md:w-[70%] w-[90%] mx-auto">
        {error ? (
          <div className="text-red-500 text-center bg-white p-6 w-[100%] col-span-4">
            <h1 className="text-2xl">Failed to load categories</h1>
            <p>Please ensure you are connected to the internet</p>
          </div>
        ) : !data ? (
          <div className="text-gray-900 text-center bg-white p-6 w-[100%] col-span-4">
            <h1 className="text-xl">
               <FontAwesomeIcon icon={faSpinner} spin size="2x" />
            </h1>
          </div>
        ) : (
          Fomated_data.map((category) => (
            <div
              key={category.id}
              className="flex flex-col justify-between shadow-lg items-center cursor-pointer hover:shadow-lg transition border border-gray-100 rounded-lg"
              onClick={() => router.push(`/category/${category.slug}`)}
            >
              <h3 className="text-sm font-semibold order-2 text-gray-700 pb-2">
                {category.name}
              </h3>
              <Image
                src={category.image}
                alt={category.name}
                className="object-contain order-1 mb-2 border rounded-t-lg"
                width={500}
                height={500}
              />
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default ProductCategory;
