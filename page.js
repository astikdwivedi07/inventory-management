"use client"
import Header from "./components/Header"
import { useState, useEffect, unstable_startGestureTransition} from 'react'

export default function Home() {
  const [productForm, setProductForm] = useState({})
  
  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          category: form.category,
          quantity: Number(form.quantity),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Product added ✅");
        setForm({ name: "", category: "", quantity: "" });
      } else {
        alert(data.message || "Error adding product ❌");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong ❌");
    }
  };
  
  const handleChange = (e) => {
    setProductForm({...productForm, [e.target.name]: e.target.value})
  }

  return (
    <>
      <Header />

      <div className="container mx-auto p-8 space-y-10">

        {/* DASHBOARD CARDS */}
        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white shadow-md rounded-lg p-6 border-l-4 border-green-500">
            <h2 className="text-gray-500 text-sm">Total Products</h2>
            <p className="text-3xl font-bold mt-2">18</p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 border-l-4 border-yellow-500">
            <h2 className="text-gray-500 text-sm">Low Stock</h2>
            <p className="text-3xl font-bold mt-2">3</p>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6 border-l-4 border-red-500">
            <h2 className="text-gray-500 text-sm">Out of Stock</h2>
            <p className="text-3xl font-bold mt-2">1</p>
          </div>

        </div>


        {/* SEARCH SECTION */}

        <div className="bg-white p-6 rounded-lg shadow-md">

          <h1 className="text-3xl font-bold text-red-600 border-l-4 border-red-500 pl-3 mb-6">
            Search Product
          </h1>

          <div className="flex flex-col md:flex-row gap-4">

            <input
              type="text"
              placeholder="Search product..."
              className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none"
            />

            <select className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-red-400 outline-none">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Clothing</option>
            </select>

            <button className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600">
              Search
            </button>

          </div>

        </div>


        {/* ADD PRODUCT */}

        <div className="bg-white p-6 rounded-lg shadow-md max-w-lg">

          <h1 className="text-3xl font-bold text-red-600 border-l-4 border-red-500 pl-3 mb-6">
            Add Product
          </h1>

          <form className="space-y-4">

            <div>
              <label className="text-sm font-medium">Product Slug</label>
              <input name = 'slug' onChange = {handleChange}
                type="text"
                className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-red-400 outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Category</label>
              <input name = 'category' onChange = {handleChange}
                type="text"
                className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-red-400 outline-none"
              />
            </div>

            <div>
              <label className="text-sm font-medium">Quantity</label>
              <input name = 'quantity' onChange = {handleChange}
                type="number"
                className="w-full border rounded-lg p-2 mt-1 focus:ring-2 focus:ring-red-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
            >
              Add Product
            </button>

          </form>

        </div>


        {/* STOCK TABLE */}

        <div className="bg-white p-6 rounded-lg shadow-md">

          <h1 className="text-3xl font-bold text-red-600 border-l-4 border-red-500 pl-3 mb-6">
            Current Stock
          </h1>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-red-500 text-white">
                <tr>
                  <th className="p-3 text-left">Product</th>
                  <th className="p-3 text-left">Category</th>
                  <th className="p-3 text-left">Quantity</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>

              <tbody>

                <tr className="border-b hover:bg-gray-50">
                  <td className="p-3">Laptop</td>
                  <td className="p-3">Electronics</td>
                  <td className="p-3">15</td>
                  <td className="p-3 text-green-600 font-semibold">In Stock</td>
                  <td className="p-3 flex gap-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                      Edit
                    </button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                      Delete
                    </button>
                  </td>
                </tr>

                <tr className="border-b hover:bg-gray-50">
                  <td className="p-3">Mouse</td>
                  <td className="p-3">Accessories</td>
                  <td className="p-3">3</td>
                  <td className="p-3 text-yellow-600 font-semibold">Low Stock</td>
                  <td className="p-3 flex gap-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                      Edit
                    </button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                      Delete
                    </button>
                  </td>
                </tr>

                <tr className="hover:bg-gray-50">
                  <td className="p-3">Keyboard</td>
                  <td className="p-3">Accessories</td>
                  <td className="p-3">0</td>
                  <td className="p-3 text-red-600 font-semibold">Out of Stock</td>
                  <td className="p-3 flex gap-2">
                    <button className="bg-blue-500 text-white px-3 py-1 rounded text-sm">
                      Edit
                    </button>
                    <button className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                      Delete
                    </button>
                  </td>
                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </div>
    </>
  )
}