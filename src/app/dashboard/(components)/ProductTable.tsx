"use client";
import Image from "next/image";
import { Trash2, Plus, Pencil } from "lucide-react";
import { apiService } from "@/src/services/api";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Product } from "@/src/types";

export default function ProductTable() {
  const queryClient = useQueryClient();

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: apiService.getProducts,
  });

  const handleDelete = (id: string) => {
    const confirmDelete = confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    queryClient.setQueryData<Product[]>(["products"], (old = []) =>
      old.filter((p) => p.id !== id),
    );
  };

  const handleAddProduct = () => {
    alert("Add feature coming soon");
  };

  const handleEdit = (id: string) => {
    alert(`Editing product : ${id}`);
  };

  if (isLoading) return <p className="p-6">Loading products...</p>;
  if (isError)
    return (
      <p className="p-6 text-red-500 text-center">Failed to load products</p>
    );

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Product List</h2>
          <p className="text-[11px] text-slate-400">Manage products</p>
        </div>

        <button
          onClick={handleAddProduct}
          className="flex items-center gap-1 bg-black text-white text-xs px-3 py-2 rounded-lg hover:bg-slate-800 transition"
        >
          <Plus size={14} />
          Add Product
        </button>
      </div>

      {/* TABLE */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full min-w-225 text-left text-xs">
          <thead>
            <tr className="border-b text-[10px] uppercase text-slate-400">
              <th className="py-3 px-2">Product</th>
              <th className="py-3 px-2">Category</th>
              <th className="py-3 px-2">Price</th>
              <th className="py-3 px-2">Stock</th>
              <th className="py-3 px-2 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-slate-50 transition">
                <td className="py-3 px-2">
                  <div className="flex items-center gap-3">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={44}
                      height={44}
                      className="rounded-lg object-cover border"
                    />
                    <div>
                      <p className="font-semibold text-slate-900 text-xs">
                        {product.name}
                      </p>
                      <p className="text-[10px] text-slate-400 line-clamp-1 max-w-55">
                        {product.description}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="py-3 px-2 text-slate-500 text-[11px]">
                  {product.category}
                </td>

                <td className="py-3 px-2 font-mono font-bold">
                  Rs. {product.price}
                </td>

                <td className="py-3 px-2 text-xs font-semibold">
                  {product.stock}
                </td>

                <td className="py-3 px-2 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(product.name)}
                      className="text-slate-400 hover:text-slate-700 text-xs"
                      title="Edit Product"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500 hover:text-red-700"
                      title="Delete Product"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
