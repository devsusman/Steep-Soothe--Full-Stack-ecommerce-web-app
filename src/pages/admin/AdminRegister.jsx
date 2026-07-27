// src/pages/admin/AdminRegister.jsx
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { registerAdmin } from '../../redux/slices/authSlice'
import { Shield, Mail, Lock, User, Key, ArrowLeft } from 'lucide-react'

const adminRegisterSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  adminSecret: z.string().min(1, 'Admin secret key is required')
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
})

const AdminRegister = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(adminRegisterSchema)
  })

  const onSubmit = async (data) => {
    const result = await dispatch(registerAdmin({
      email: data.email,
      password: data.password,
      name: data.name,
      adminSecret: data.adminSecret
    }))
    
    if (!result.error) {
      navigate('/admin/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-slate-50 to-amber-50/30">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Store
        </Link>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-amber-100 rounded-full">
              <Shield className="w-10 h-10 text-amber-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Admin Registration</h1>
          <p className="text-slate-500">Create an admin account to manage your store</p>
        </div>

        {/* Admin Register Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                {...register('name')}
                placeholder="John Doe"
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-sm mt-1.5">{errors.name.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                {...register('email')}
                placeholder="admin@example.com"
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1.5">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="password"
                {...register('password')}
                placeholder="Min 6 characters"
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
              />
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1.5">{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="password"
                {...register('confirmPassword')}
                placeholder="Confirm your password"
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
              />
            </div>
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm mt-1.5">{errors.confirmPassword.message}</p>
            )}
          </div>

          {/* Admin Secret Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Admin Secret Key
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="password"
                {...register('adminSecret')}
                placeholder="Enter admin secret key"
                className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-lg text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-100 transition-all"
              />
            </div>
            {errors.adminSecret && (
              <p className="text-red-500 text-sm mt-1.5">{errors.adminSecret.message}</p>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Creating Admin Account...
              </>
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Register as Admin
              </>
            )}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-slate-500 mt-6">
          Already have admin access?{' '}
          <Link 
            to="/login"
            className="text-amber-600 hover:text-amber-700 font-medium transition-colors"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default AdminRegister