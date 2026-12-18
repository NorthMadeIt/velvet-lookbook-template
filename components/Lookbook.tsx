'use client'

import { useState } from 'react'
import Image from 'next/image'
import Hotspot from './Hotspot'
import ProductCard from './ProductCard'
import lookbookData from '@/data/lookbook.json'
import productsData from '@/data/products.json'

export default function Lookbook() {
  const [activeProduct, setActiveProduct] = useState<any>(null)
  const look = lookbookData[0]

  const handleHotspotClick = (productId: string) => {
    const product = productsData.find((p) => p.id === productId)
    setActiveProduct(product || null)
  }

  return (
    <div className="relative w-full max-w-md mx-auto bg-gray-100 min-h-screen">
      <div className="relative aspect-[3/4] w-full">
        {/* Placeholder for model image - replace with real image */}
        <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
          <p className="text-gray-500 text-sm">Model Image</p>
        </div>

        {look.hotspots.map((hotspot) => (
          <Hotspot
            key={hotspot.id}
            x={hotspot.x}
            y={hotspot.y}
            onClick={() => handleHotspotClick(hotspot.productId)}
          />
        ))}
      </div>

      {activeProduct && (
        <ProductCard
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
        />
      )}
    </div>
  )
}
