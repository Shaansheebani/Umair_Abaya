// "use client"

// import { useState, useEffect } from "react"
// import { Plus, Edit, Trash2, Save, X, FolderTree } from "lucide-react"
// import { addCategory, deleteCategory, fetchcategory, updateCategory } from "../api"
// import { toast, ToastContainer } from "react-toastify"



// const CategoryManagement = () => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState(null)
//   const [newCategory, setNewCategory] = useState("")
//   const [editingCategory, setEditingCategory] = useState(null)
//   const [editName, setEditName] = useState("")


//   // Fetch categories
//   useEffect(() => {
//     const fetchCategories = async () => {
//       setLoading(true)
//       try {

//         const response = await fetchcategory();
//         if (response.data) {
//           setCategories(response.data)
//         }
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching categories:", error)
//         setError("Failed to load categories. Please try again.")
//         setLoading(false)
//       }
//     }
//     fetchCategories()
//   }, [])

//   const handleAddCategory = async () => {
//     if (!newCategory.trim()) return
//     try {
//       const newId = (categories.length + 1).toString()
//       const response = await addCategory(newCategory);
//       const newCategoryObj = response.data
//       if (response.data) { setCategories([...categories, newCategoryObj]) }
//       setNewCategory("")
//       toast.success("New Category Added successfullly.")
//     } catch (error) {
//       console.error("Error adding category:", error)
//       setError("Failed to add category. Please try again.")
//     }
//   }

//   const handleEditCategory = (category) => {
//     setEditingCategory(category._id)
//     setEditName(category.name)

//   }

//   const handleSaveEdit = async (id) => {
//     if (!editName.trim()) return
//     try {
//       const response = await updateCategory(id, editName.trim());
//       setCategories(categories.map((cat) => (cat._id === id ? { ...cat, name: editName.trim() } : cat)))
//       setEditingCategory(null)
//       setEditName("")
//       toast.info("Category Edited Successfully...")
//     } catch (error) {
//       console.error("Error updating category:", error)
//       setError("Failed to update category. Please try again.")
//     }
//   }

//   const handleDeleteCategory = async (id) => {
//     try {
//       const response = await deleteCategory(id);
//       setCategories(categories.filter((cat) => cat._id !== id))
//       toast.success("Category Deleted Successfully..")
//     } catch (error) {
//       console.error("Error deleting category:", error)
//       setError("Failed to delete category. Please try again.")
//     }
//   }

//   return (
//     <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
//       <div className="px-6 py-4 bg-primary-600 text-white flex items-center">
//         <FolderTree className="mr-2" size={24} />
//         <h2 className="text-xl font-bold">Category Management</h2>
//         <ToastContainer />
//       </div>

//       {error && <div className="p-4 bg-red-50 text-red-700 border-b border-red-100">{error}</div>}

//       <div className="p-6">
//         {/* Add New Category */}
//         <div className="mb-6">
//           <h3 className="text-lg font-medium mb-3">Add New Category</h3>
//           <div className="flex">
//             <input
//               type="text"
//               value={newCategory}
//               onChange={(e) => setNewCategory(e.target.value)}
//               placeholder="Enter category name"
//               className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//             />
//             <button
//               onClick={handleAddCategory}
//               disabled={!newCategory.trim()}
//               className="px-4 ml-4  py-2 bg-primary-600 text-white rounded-r-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center"
//             >
//               <Plus size={18} className="mr-1" />
//               Add
//             </button>
//           </div>
//         </div>

//         {/* Categories List */}
//         <div>
//           <h3 className="text-lg font-medium mb-3">Categories</h3>

//           {loading ? (
//             <div className="text-center py-4 text-black">Loading categories...</div>
//           ) : categories.length === 0 ? (
//             <div className="text-center py-4 text-gray-500">No categories found.</div>
//           ) : (
//             <div className="border rounded-md overflow-hidden">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Name
//                     </th>
//                     <th
//                       scope="col"
//                       className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
//                     >
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {categories.map((category) => (
//                     <tr key={category._id}>
//                       <td className="px-6 py-4 whitespace-nowrap">
//                         {editingCategory === category._id ? (
//                           <input
//                             type="text"
//                             value={editName}
//                             onChange={(e) => setEditName(e.target.value)}
//                             className="w-full px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
//                           />
//                         ) : (
//                           <div className="text-sm font-medium text-gray-900">{category.name}</div>
//                         )}
//                       </td>
//                       <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                         {editingCategory === category._id ? (
//                           <div className="flex justify-end space-x-2">
//                             <button
//                               onClick={() => handleSaveEdit(category._id)}
//                               className="text-green-600 hover:text-green-900"
//                             >
//                               <Save size={18} />
//                             </button>
//                             <button
//                               onClick={() => setEditingCategory(null)}
//                               className="text-gray-600 hover:text-gray-900"
//                             >
//                               <X size={18} />
//                             </button>
//                           </div>
//                         ) : (
//                           <div className="flex justify-end space-x-3">
//                             <button
//                               onClick={() => handleEditCategory(category)}
//                               className="text-blue-600 hover:text-blue-900"
//                             >
//                               <Edit size={18} />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteCategory(category._id)}
//                               className="text-red-600 hover:text-red-900"
//                             >
//                               <Trash2 size={18} />
//                             </button>
//                           </div>
//                         )}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default CategoryManagement


"use client"

import { useState, useEffect } from "react"
import { Plus, Edit, Trash2, Save, X, FolderTree, Image as ImageIcon } from "lucide-react"
import { addCategory, deleteCategory, fetchcategory, updateCategory } from "../api"
import { toast, ToastContainer } from "react-toastify"

const CategoryManagement = () => {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [newCategory, setNewCategory] = useState("")
  const [newImage, setNewImage] = useState(null)
  const [preview, setPreview] = useState(null)

  const [editingCategory, setEditingCategory] = useState(null)
  const [editName, setEditName] = useState("")
  const [editImage, setEditImage] = useState(null)
  const [editPreview, setEditPreview] = useState(null)

  /* ================= FETCH ================= */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetchcategory()
        setCategories(response.data || [])
      } catch (error) {
        setError("Failed to load categories")
      } finally {
        setLoading(false)
      }
    }
    fetchCategories()
  }, [])

  /* ================= ADD ================= */
  const handleAddCategory = async () => {
    if (!newCategory.trim()) return

    try {
      const formData = new FormData()
      formData.append("name", newCategory)
      if (newImage) formData.append("image", newImage)

      const res = await addCategory(formData)
      setCategories([res.data, ...categories])

      setNewCategory("")
      setNewImage(null)
      setPreview(null)

      toast.success("Category added successfully")
    } catch {
      toast.error("Failed to add category")
    }
  }

  /* ================= EDIT ================= */
  const handleEditCategory = (category) => {
    setEditingCategory(category._id)
    setEditName(category.name)
    setEditPreview(category.image || null)
    setEditImage(null)
  }

  const handleSaveEdit = async (id) => {
    if (!editName.trim()) return

    try {
      const formData = new FormData()
      formData.append("name", editName)
      if (editImage) formData.append("image", editImage)

      const res = await updateCategory(id, formData)

      setCategories(categories.map(c => (c._id === id ? res.data : c)))

      setEditingCategory(null)
      setEditName("")
      setEditImage(null)
      setEditPreview(null)

      toast.success("Category updated")
    } catch {
      toast.error("Update failed")
    }
  }

  /* ================= DELETE ================= */
  const handleDeleteCategory = async (id) => {
    try {
      await deleteCategory(id)
      setCategories(categories.filter(c => c._id !== id))
      toast.success("Category deleted")
    } catch {
      toast.error("Delete failed")
    }
  }

  /* ================= IMAGE PREVIEW ================= */
  const handleImageChange = (file, setter, previewSetter) => {
    setter(file)
    previewSetter(URL.createObjectURL(file))
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      <ToastContainer />

      <div className="px-6 py-4 bg-primary-600 text-white flex items-center">
        <FolderTree className="mr-2" />
        <h2 className="text-xl font-bold">Category Management</h2>
      </div>

      <div className="p-6">

        {/* ADD CATEGORY */}
        <div className="mb-6">
          <h3 className="text-lg font-medium mb-3">Add New Category</h3>

          <input
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Category name"
            className="w-full mb-2 px-4 py-2 border rounded"
          />

          <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-600 mb-2">
            <ImageIcon size={16} />
            Upload Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) =>
                handleImageChange(e.target.files[0], setNewImage, setPreview)
              }
            />
          </label>

          {preview && (
            <img src={preview} className="w-24 h-24 object-cover rounded mb-2" />
          )}

          <button
            onClick={handleAddCategory}
            className="px-4 py-2 bg-primary-600 text-white rounded"
          >
            <Plus size={16} className="inline mr-1" />
            Add Category
          </button>
        </div>

        {/* CATEGORY TABLE */}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-2 text-left">Image</th>
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {categories.map((cat) => (
                <tr key={cat._id} className="border-t">
                  <td className="p-2">
                    <img
                      src={cat.image}
                      alt=""
                      className="w-12 h-12 object-cover rounded"
                    />
                  </td>

                  <td className="p-2">
                    {editingCategory === cat._id ? (
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="border px-2 py-1 w-full"
                      />
                    ) : (
                      cat.name
                    )}
                  </td>

                  <td className="p-2 text-right">
                    {editingCategory === cat._id ? (
                      <>
                        <label className="cursor-pointer mr-2">
                          <ImageIcon size={16} />
                          <input
                            type="file"
                            hidden
                            onChange={(e) =>
                              handleImageChange(
                                e.target.files[0],
                                setEditImage,
                                setEditPreview
                              )
                            }
                          />
                        </label>

                        <button onClick={() => handleSaveEdit(cat._id)}>
                          <Save size={18} />
                        </button>

                        <button onClick={() => setEditingCategory(null)}>
                          <X size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => handleEditCategory(cat)}>
                          <Edit size={18} />
                        </button>
                        <button onClick={() => handleDeleteCategory(cat._id)}>
                          <Trash2 size={18} />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default CategoryManagement
