// src/components/products/FilterSidebar.jsx
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { 
  SlidersHorizontal, 
  X,
  Coffee,
  Leaf,
  Flame,
  Mountain,
  DollarSign,
  Zap,
  Tag
} from 'lucide-react'

const roastLevels = [
  { value: 'light', label: 'Light Roast', color: 'bg-amber-200' },
  { value: 'medium', label: 'Medium Roast', color: 'bg-amber-500' },
  { value: 'dark', label: 'Dark Roast', color: 'bg-amber-900' },
  { value: 'espresso', label: 'Espresso Roast', color: 'bg-stone-800' }
]

const origins = [
  'Ethiopia', 'Colombia', 'Brazil', 'Guatemala', 
  'Kenya', 'Costa Rica', 'Indonesia', 'Vietnam'
]

const grindTypes = [
  { value: 'whole-bean', label: 'Whole Bean' },
  { value: 'coarse', label: 'Coarse (French Press)' },
  { value: 'medium', label: 'Medium (Drip/Pour Over)' },
  { value: 'fine', label: 'Fine (Espresso)' },
  { value: 'extra-fine', label: 'Extra Fine (Turkish)' }
]

const caffeineLevels = [
  { value: 'decaf', label: 'Decaf', icon: Leaf },
  { value: 'low', label: 'Low Caffeine', icon: Coffee },
  { value: 'regular', label: 'Regular', icon: Zap },
  { value: 'high', label: 'High Caffeine', icon: Flame }
]

const categories = [
  { value: 'green', label: 'Green Tea', emoji: '🍵' },
  { value: 'black', label: 'Black Tea', emoji: '☕' },
  { value: 'herbal', label: 'Herbal Tea', emoji: '🌿' },
  { value: 'oolong', label: 'Oolong Tea', emoji: '🫖' },
  { value: 'white', label: 'White Tea', emoji: '🍃' },
  { value: 'puerh', label: 'Pu-erh Tea', emoji: '🌱' }
]

// Default filter values
const defaultFilters = {
  category: '',
  roastLevel: [],
  origin: [],
  grindType: [],
  caffeine: [],
  priceRange: [0, 100]
}

const FilterSidebar = ({ 
  filters = defaultFilters,
  onFilterChange = () => {},
  isOpen = false, 
  onClose = () => {} 
}) => {
  const [searchParams, setSearchParams] = useSearchParams()
  
  // Safely access priceRange with fallback
  const [priceRange, setPriceRange] = useState(
    filters?.priceRange || [0, 100]
  )

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange]
    newRange[index] = Number(value)
    setPriceRange(newRange)
    onFilterChange({ ...filters, priceRange: newRange })
  }

  const toggleArrayFilter = (key, value) => {
    const current = filters[key] || []
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    onFilterChange({ ...filters, [key]: updated })
  }

  const handleCategorySelect = (categoryValue) => {
    const newCategory = filters.category === categoryValue ? '' : categoryValue
    onFilterChange({ ...filters, category: newCategory })
    
    // Update URL params
    if (newCategory) {
      setSearchParams({ category: newCategory })
    } else {
      setSearchParams({})
    }
  }

  const isActive = (key, value) => {
    const current = filters[key] || []
    return current.includes(value)
  }

  const clearFilters = () => {
    setPriceRange([0, 100])
    onFilterChange({
      category: '',
      roastLevel: [],
      origin: [],
      grindType: [],
      caffeine: [],
      priceRange: [0, 100]
    })
    // Clear URL params
    setSearchParams({})
  }

  const hasActiveFilters = () => {
    return (
      (filters.category) ||
      (filters.roastLevel?.length > 0) ||
      (filters.origin?.length > 0) ||
      (filters.grindType?.length > 0) ||
      (filters.caffeine?.length > 0) ||
      filters.priceRange?.[0] > 0 ||
      filters.priceRange?.[1] < 100
    )
  }

  const sidebarContent = (
    <div className="h-full overflow-y-auto p-6">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-amber-700" />
          <h2 className="text-lg font-bold text-stone-800">Filters</h2>
        </div>
        {hasActiveFilters() && (
          <button
            onClick={clearFilters}
            className="text-sm font-medium text-amber-600 hover:text-amber-700"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category Section */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Tag className="h-4 w-4 text-stone-500" />
          <h3 className="font-semibold text-stone-700">Category</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => handleCategorySelect(category.value)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition-all ${
                filters.category === category.value
                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-amber-300 hover:bg-stone-50'
              }`}
            >
              <span className="text-base">{category.emoji}</span>
              {category.label}
              {filters.category === category.value && (
                <X className="ml-auto h-3.5 w-3.5 text-amber-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <DollarSign className="h-4 w-4 text-stone-500" />
          <h3 className="font-semibold text-stone-700">Price Range</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">$</span>
              <input
                type="number"
                value={priceRange[0]}
                onChange={(e) => handlePriceChange(0, e.target.value)}
                className="w-full rounded-lg border border-stone-200 py-2 pl-7 pr-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                placeholder="Min"
              />
            </div>
            <span className="text-stone-400">-</span>
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-stone-400">$</span>
              <input
                type="number"
                value={priceRange[1]}
                onChange={(e) => handlePriceChange(1, e.target.value)}
                className="w-full rounded-lg border border-stone-200 py-2 pl-7 pr-3 text-sm outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                placeholder="Max"
              />
            </div>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={priceRange[1]}
            onChange={(e) => handlePriceChange(1, e.target.value)}
            className="w-full accent-amber-600"
          />
          <div className="flex justify-between text-xs text-stone-500">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Roast Level */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Flame className="h-4 w-4 text-stone-500" />
          <h3 className="font-semibold text-stone-700">Roast Level</h3>
        </div>
        <div className="space-y-2">
          {roastLevels.map((roast) => (
            <button
              key={roast.value}
              onClick={() => toggleArrayFilter('roastLevel', roast.value)}
              className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-all ${
                isActive('roastLevel', roast.value)
                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-amber-300 hover:bg-stone-50'
              }`}
            >
              <span className={`h-4 w-4 rounded-full ${roast.color} ring-2 ring-white`} />
              <span className="font-medium">{roast.label}</span>
              {isActive('roastLevel', roast.value) && (
                <X className="ml-auto h-4 w-4 text-amber-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Origin */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Mountain className="h-4 w-4 text-stone-500" />
          <h3 className="font-semibold text-stone-700">Origin</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {origins.map((origin) => (
            <button
              key={origin}
              onClick={() => toggleArrayFilter('origin', origin)}
              className={`rounded-lg border px-3 py-2 text-xs font-medium transition-all ${
                isActive('origin', origin)
                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-amber-300 hover:bg-stone-50'
              }`}
            >
              {origin}
            </button>
          ))}
        </div>
      </div>

      {/* Grind Type */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Coffee className="h-4 w-4 text-stone-500" />
          <h3 className="font-semibold text-stone-700">Grind Type</h3>
        </div>
        <div className="space-y-2">
          {grindTypes.map((grind) => (
            <button
              key={grind.value}
              onClick={() => toggleArrayFilter('grindType', grind.value)}
              className={`flex w-full items-center rounded-lg border px-4 py-2.5 text-left text-sm transition-all ${
                isActive('grindType', grind.value)
                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                  : 'border-stone-200 bg-white text-stone-600 hover:border-amber-300 hover:bg-stone-50'
              }`}
            >
              <span className="font-medium">{grind.label}</span>
              {isActive('grindType', grind.value) && (
                <X className="ml-auto h-4 w-4 text-amber-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Caffeine Level */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Zap className="h-4 w-4 text-stone-500" />
          <h3 className="font-semibold text-stone-700">Caffeine</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {caffeineLevels.map((caffeine) => {
            const Icon = caffeine.icon
            return (
              <button
                key={caffeine.value}
                onClick={() => toggleArrayFilter('caffeine', caffeine.value)}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium transition-all ${
                  isActive('caffeine', caffeine.value)
                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                    : 'border-stone-200 bg-white text-stone-600 hover:border-amber-300 hover:bg-stone-50'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {caffeine.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 flex-shrink-0 lg:block">
        <div className="sticky top-24 rounded-xl border border-stone-200 bg-white shadow-sm">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-black/50 lg:hidden" 
            onClick={onClose}
          />
          <div className="fixed inset-y-0 left-0 z-50 w-80 bg-white lg:hidden">
            <div className="flex h-14 items-center justify-between border-b border-stone-200 px-4">
              <span className="font-bold text-stone-800">Filters</span>
              <button onClick={onClose} className="rounded-lg p-2 hover:bg-stone-100">
                <X className="h-5 w-5 text-stone-500" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </>
      )}
    </>
  )
}

export default FilterSidebar