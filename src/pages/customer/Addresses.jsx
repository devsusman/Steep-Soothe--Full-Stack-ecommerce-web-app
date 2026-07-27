import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { Plus, MapPin, Home, Briefcase, Star, Trash2, Check } from 'lucide-react'
import toast from 'react-hot-toast'

const Addresses = () => {
  const { user } = useSelector((state) => state.auth)
  const [addresses, setAddresses] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    label: 'home',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA',
    isDefault: false
  })

  useEffect(() => {
    if (!user?.uid) return

    const unsubscribe = onSnapshot(
      collection(db, 'users', user.uid, 'addresses'),
      (snapshot) => {
        const addrs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        setAddresses(addrs)
      }
    )

    return () => unsubscribe()
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const addressRef = editingId
        ? doc(db, 'users', user.uid, 'addresses', editingId)
        : doc(collection(db, 'users', user.uid, 'addresses'))

      // If setting as default, unset others
      if (formData.isDefault) {
        addresses.forEach(async (addr) => {
          if (addr.id !== editingId && addr.isDefault) {
            await setDoc(doc(db, 'users', user.uid, 'addresses', addr.id), {
              ...addr,
              isDefault: false
            })
          }
        })
      }

      await setDoc(addressRef, {
        ...formData,
        updatedAt: new Date().toISOString()
      })

      toast.success(editingId ? 'Address updated!' : 'Address added!')
      resetForm()
    } catch (error) {
      toast.error('Failed to save address')
    }
  }

  const handleDelete = async (addressId) => {
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'addresses', addressId))
      toast.success('Address removed')
    } catch (error) {
      toast.error('Failed to remove address')
    }
  }

  const handleEdit = (address) => {
    setFormData({
      label: address.label,
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
      isDefault: address.isDefault
    })
    setEditingId(address.id)
    setShowForm(true)
  }

  const resetForm = () => {
    setFormData({
      label: 'home',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'USA',
      isDefault: false
    })
    setEditingId(null)
    setShowForm(false)
  }

  const labelIcons = {
    home: Home,
    work: Briefcase,
    other: MapPin
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">My Addresses</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-light text-white rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add New
        </button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <div className="bg-bg-card border border-border rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Address' : 'New Address'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-3">
              {['home', 'work', 'other'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFormData({ ...formData, label: type })}
                  className={`flex-1 py-2 rounded-lg border text-sm capitalize transition-colors ${
                    formData.label === type
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border hover:border-primary-light'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <input
              type="text"
              placeholder="Street Address"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              required
              className="w-full px-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none"
            />

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
                className="w-full px-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none"
              />
              <input
                type="text"
                placeholder="State"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                required
                className="w-full px-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="ZIP Code"
                value={formData.zipCode}
                onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                required
                className="w-full px-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none"
              />
              <input
                type="text"
                placeholder="Country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                required
                className="w-full px-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none"
              />
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isDefault}
                onChange={(e) => setFormData({ ...formData, isDefault: e.target.checked })}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-sm">Set as default address</span>
            </label>

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 py-3 bg-primary hover:bg-primary-light text-white rounded-lg font-medium transition-colors"
              >
                {editingId ? 'Update Address' : 'Save Address'}
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-3 border border-border rounded-lg hover:border-accent transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Address List */}
      <div className="space-y-4">
        {addresses.map((address) => {
          const Icon = labelIcons[address.label] || MapPin

          return (
            <div
              key={address.id}
              className={`bg-bg-card border rounded-xl p-5 transition-colors ${
                address.isDefault ? 'border-accent' : 'border-border hover:border-primary-light'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${address.isDefault ? 'bg-accent/20' : 'bg-bg-dark'}`}>
                    <Icon className={`w-5 h-5 ${address.isDefault ? 'text-accent' : 'text-text-muted'}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold capitalize">{address.label}</h3>
                      {address.isDefault && (
                        <span className="flex items-center gap-1 px-2 py-0.5 bg-accent/20 text-accent text-xs rounded-full">
                          <Star className="w-3 h-3 fill-accent" />
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-text-muted text-sm mt-1">{address.street}</p>
                    <p className="text-text-muted text-sm">
                      {address.city}, {address.state} {address.zipCode}
                    </p>
                    <p className="text-text-muted text-sm">{address.country}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(address)}
                    className="p-2 text-text-muted hover:text-accent transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(address.id)}
                    className="p-2 text-text-muted hover:text-danger transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Addresses