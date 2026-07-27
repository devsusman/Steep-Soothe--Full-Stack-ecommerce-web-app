import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { updateProfile } from 'firebase/auth'
import { doc, updateDoc } from 'firebase/firestore'
import { auth, db } from '../../firebase/config'
import { setUser } from '../../redux/slices/authSlice'
import { User, Mail, Phone, Camera, Save } from 'lucide-react'
import toast from 'react-hot-toast'

const Profile = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    phone: user?.phoneNumber || ''
  })
  const [loading, setLoading] = useState(false)

  const handleUpdate = async () => {
    if (!auth.currentUser) return

    setLoading(true)
    try {
      // Update Firebase Auth profile
      await updateProfile(auth.currentUser, {
        displayName: formData.displayName
      })

      // Update Firestore user document
      await updateDoc(doc(db, 'users', user.uid), {
        displayName: formData.displayName,
        phoneNumber: formData.phone
      })

      // Update Redux state
      dispatch(setUser({
        ...user,
        displayName: formData.displayName,
        phoneNumber: formData.phone
      }))

      toast.success('Profile updated successfully!')
      setEditing(false)
    } catch (error) {
      toast.error('Failed to update profile')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="bg-bg-card border border-border rounded-xl p-8">
        {/* Avatar */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt=""
                className="w-24 h-24 rounded-full object-cover border-2 border-accent"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center border-2 border-accent">
                <User className="w-10 h-10 text-accent" />
              </div>
            )}
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-bg-card border border-border rounded-full flex items-center justify-center hover:border-accent">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <h2 className="text-xl font-bold mt-4">{user?.displayName || 'User'}</h2>
          <p className="text-text-muted">{user?.email}</p>
          <span className="mt-2 px-3 py-1 bg-primary/20 text-primary-light text-xs font-medium rounded-full capitalize">
            {user?.role || 'Customer'}
          </span>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                disabled={!editing}
                className="w-full pl-11 pr-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none disabled:opacity-50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full pl-11 pr-4 py-3 bg-bg-dark border border-border rounded-lg opacity-50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                disabled={!editing}
                placeholder="+1 (555) 000-0000"
                className="w-full pl-11 pr-4 py-3 bg-bg-dark border border-border rounded-lg focus:border-primary-light focus:outline-none disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-8">
          {editing ? (
            <>
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary hover:bg-primary-light text-white rounded-lg font-medium transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                onClick={() => {
                  setEditing(false)
                  setFormData({
                    displayName: user?.displayName || '',
                    phone: user?.phoneNumber || ''
                  })
                }}
                className="px-6 py-3 border border-border rounded-lg hover:border-accent transition-colors"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="w-full py-3 bg-bg-dark border border-border hover:border-accent rounded-lg transition-colors"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile