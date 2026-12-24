import { useEffect, useState } from 'react'
import ItemSection from '../components/ItemSection.jsx'
import { getProductsByPage } from '../services/productApi.js'

const TOTAL_PRODUCTS = 20

export function AllProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(5)

  useEffect(() => {
    let cancelled = false

    getProductsByPage(currentPage, itemsPerPage, TOTAL_PRODUCTS)
      .then((data) => {
        if (cancelled) return
        setProducts(data)
        setError(null)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [currentPage, itemsPerPage])

  const totalPages = Math.max(1, Math.ceil(TOTAL_PRODUCTS / itemsPerPage))

  const goToPage = (pageNumber) => {
    setLoading(true)
    setError(null)
    setCurrentPage(pageNumber)
  }

  const handleLimitChange = (e) => {
    setLoading(true)
    setError(null)
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1)
  }

  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0 py-8 min-h-screen">
      <ItemSection
        id="all-products"
        title="All Products"
        items={products}
        loading={loading}
        error={error}
        skeletonCount={itemsPerPage}
        className="mb-8"
      />

      {!loading && !error && products.length > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <label htmlFor="items-per-page">Tampilkan:</label>
            <select
              id="items-per-page"
              value={itemsPerPage}
              onChange={handleLimitChange}
              className="border border-gray-300 rounded px-2 py-1 text-sm bg-white"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => goToPage(pageNumber)}
                  className={`px-3 py-1.5 text-sm border rounded ${
                    currentPage === pageNumber
                      ? 'bg-black text-white border-black'
                      : 'border-gray-300 hover:bg-gray-100'
                  }`}
                >
                  {pageNumber}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </main>
  )
}
