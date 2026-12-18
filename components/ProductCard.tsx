'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useCart } from '@/lib/store'

export default function ProductCard({ product, onClose }: any) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || product.sizes[0])
  const addItem = useCart((state) => state.addItem)

  const handleAdd = () => {
    addItem({
      id: product.id + selectedColor.name + selectedSize,
      name: product.name,
      price: product.price,
      color: selectedColor.name,
      size: selectedSize,
      image: selectedColor.image,
      quantity: 1,
    })
    onClose()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
        className="fixed bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl z-50 p-6 max-w-md mx-auto"
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-medium">{product.name}</h3>
            <p className="text-gray-500">${product.price}</p>
          </div>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="flex gap-2 mb-4">
          {product.colors.map((color: any) => (
            <button
              key={color.name}
              onClick={() => setSelectedColor(color)}
              className={`w-8 h-8 rounded-full border-2 ${
                selectedColor.name === color.name ? 'border-black' : 'border-transparent'
              }`}
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>

        <div className="flex gap-2 mb-6">
          {product.sizes.map((size: string) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`px-3 py-1 border rounded ${
                selectedSize === size ? 'bg-black text-white' : 'border-gray-300'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          onClick={handleAdd}
          className="w-full bg-black text-white py-3 rounded-full font-medium"
        >
          Add to Bag
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
