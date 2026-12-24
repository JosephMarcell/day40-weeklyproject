import { Link } from 'react-router-dom'
import ItemCard from './ItemCard.jsx'

function ItemSection({
  id,
  title,
  items = [],
  loading,
  error,
  viewAllTo,
  skeletonCount = 5,
  className = '',
}) {
  return (
    <section id={id} className={className}>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        {viewAllTo && (
          <p className="underline mb-4">
            <Link to={viewAllTo}>Lihat semua</Link>
          </p>
        )}
      </div>

      {loading && (
        <div
          role="status"
          aria-label="Memuat produk"
          className="flex gap-5 flex-wrap justify-center md:justify-start"
        >
          <span className="sr-only">Loading...</span>
          {Array.from({ length: skeletonCount }, (_, index) => (
            <div
              key={index}
              aria-hidden="true"
              className="w-full max-w-[280px] md:max-w-none md:w-[176px] animate-pulse"
            >
              <div className="w-full h-[176px] bg-gray-200 rounded" />
              <div className="h-5 bg-gray-200 rounded mt-3 mb-2 w-4/5 mx-auto md:mx-0" />
              <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto md:mx-0" />
            </div>
          ))}
        </div>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {!loading && !error && (
        <div className="flex gap-5 flex-wrap justify-center md:justify-start">
          {items.map((item) => (
            <ItemCard
              key={item.id || item.title}
              image={item.image}
              alt={item.alt || item.title}
              title={item.title}
              price={item.price}
              to={item.id ? `/all-product/${item.id}` : undefined}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ItemSection
