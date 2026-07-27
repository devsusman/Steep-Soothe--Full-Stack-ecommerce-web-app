import { useEffect, useState } from 'react'
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import { User, Mail, Shield, ShieldCheck, Ban, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const snapshot = await getDocs(collection(db, 'users'))
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setUsers(usersData)
    } catch (error) {
      toast.error('Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      await updateDoc(doc(db, 'users', userId), {
        isActive: !currentStatus
      })

      setUsers(prev => prev.map(u => 
        u.id === userId ? { ...u, isActive: !currentStatus } : u
      ))

      toast.success(`User ${!currentStatus ? 'activated' : 'deactivated'}`)
    } catch (error) {
      toast.error('Failed to update user')
    }
  }

  const filteredUsers = users.filter(user =>
    user.displayName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-bg-card h-16 rounded-xl" />
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold">Users</h1>
          <p className="text-text-muted text-sm">{users.length} total users</p>
        </div>
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 bg-bg-card border border-border rounded-lg focus:border-primary-light focus:outline-none w-full sm:w-64"
        />
      </div>

      <div className="bg-bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="px-4 py-3 text-text-muted text-sm font-medium">User</th>
                <th className="px-4 py-3 text-text-muted text-sm font-medium">Email</th>
                <th className="px-4 py-3 text-text-muted text-sm font-medium">Role</th>
                <th className="px-4 py-3 text-text-muted text-sm font-medium">Status</th>
                <th className="px-4 py-3 text-text-muted text-sm font-medium">Joined</th>
                <th className="px-4 py-3 text-text-muted text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-bg-dark/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {user.photoURL ? (
                        <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <User className="w-4 h-4 text-primary-light" />
                        </div>
                      )}
                      <span className="font-medium">{user.displayName || 'Unnamed'}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-muted">{user.email}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      user.role === 'admin'
                        ? 'bg-purple-900/30 text-purple-400'
                        : 'bg-blue-900/30 text-blue-400'
                    }`}>
                      {user.role === 'admin' ? <ShieldCheck className="w-3 h-3" /> : <User className="w-3 h-3" />}
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      user.isActive !== false
                        ? 'bg-green-900/30 text-green-400'
                        : 'bg-red-900/30 text-red-400'
                    }`}>
                      {user.isActive !== false ? (
                        <><CheckCircle className="w-3 h-3" /> Active</>
                      ) : (
                        <><Ban className="w-3 h-3" /> Inactive</>
                      )}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-muted">
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleUserStatus(user.id, user.isActive !== false)}
                      className={`text-sm transition-colors ${
                        user.isActive !== false
                          ? 'text-danger hover:text-red-400'
                          : 'text-green-400 hover:text-green-300'
                      }`}
                    >
                      {user.isActive !== false ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-muted">No users found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Users