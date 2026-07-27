// // src/pages/customer/Register.jsx
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { z } from 'zod'
// import { useDispatch, useSelector } from 'react-redux'
// import { useNavigate } from 'react-router-dom'
// import { registerUser } from '../../redux/slices/authSlice'

// const registerSchema = z.object({
//   name: z.string().min(2, 'Name must be at least 2 characters'),
//   email: z.string().email('Invalid email address'),
//   password: z.string().min(6, 'Password must be at least 6 characters'),
//   confirmPassword: z.string()
// }).refine((data) => data.password === data.confirmPassword, {
//   message: "Passwords don't match",
//   path: ['confirmPassword']
// })

// const Register = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const { loading, error } = useSelector((state) => state.auth)
  
//   const { register, handleSubmit, formState: { errors } } = useForm({
//     resolver: zodResolver(registerSchema)
//   })

//   const onSubmit = async (data) => {
//     const result = await dispatch(registerUser({
//       email: data.email,
//       password: data.password,
//       name: data.name
//     }))
    
//     if (!result.error) {
//       navigate('/')
//     }
//   }

//   return (
//     <div className="max-w-md mx-auto mt-16">
//       <h1 className="text-3xl font-bold text-accent mb-8 text-center">Create Account</h1>
      
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//         <div>
//           <label className="block text-sm font-medium mb-1">Full Name</label>
//           <input
//             {...register('name')}
//             className="w-full px-4 py-2 rounded-lg bg-bg-card border border-border focus:border-primary-light focus:outline-none"
//           />
//           {errors.name && <p className="text-danger text-sm mt-1">{errors.name.message}</p>}
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Email</label>
//           <input
//             type="email"
//             {...register('email')}
//             className="w-full px-4 py-2 rounded-lg bg-bg-card border border-border focus:border-primary-light focus:outline-none"
//           />
//           {errors.email && <p className="text-danger text-sm mt-1">{errors.email.message}</p>}
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Password</label>
//           <input
//             type="password"
//             {...register('password')}
//             className="w-full px-4 py-2 rounded-lg bg-bg-card border border-border focus:border-primary-light focus:outline-none"
//           />
//           {errors.password && <p className="text-danger text-sm mt-1">{errors.password.message}</p>}
//         </div>
        
//         <div>
//           <label className="block text-sm font-medium mb-1">Confirm Password</label>
//           <input
//             type="password"
//             {...register('confirmPassword')}
//             className="w-full px-4 py-2 rounded-lg bg-bg-card border border-border focus:border-primary-light focus:outline-none"
//           />
//           {errors.confirmPassword && <p className="text-danger text-sm mt-1">{errors.confirmPassword.message}</p>}
//         </div>
        
//         {error && <p className="text-danger text-sm">{error}</p>}
        
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full py-3 bg-green-400 cursor-pointer bg-primary hover:bg-primary-light text-white rounded-lg font-medium transition-colors disabled:opacity-50"
//         >
//           {loading ? 'Creating Account...' : 'Create Account'}
//         </button>
//       </form>
//     </div>
//   )
// }

// export default Register

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../../redux/slices/authSlice'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword']
})

const Register = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error } = useSelector((state) => state.auth)
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data) => {
    const result = await dispatch(registerUser({
      email: data.email,
      password: data.password,
      name: data.name
    }))
    
    if (!result.error) {
      navigate('/')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">Create Account</h1>
          <p className="text-gray-600 dark:text-gray-400">Join the Steep & Soothe community</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input
              {...register('name')}
              className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input
              type="email"
              {...register('email')}
              className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
            <input
              type="password"
              {...register('password')}
              className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
            <input
              type="password"
              {...register('confirmPassword')}
              className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
          Already have an account?{' '}
          <Link 
            to="/login"
            className="text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 font-medium transition-colors inline-flex items-center gap-1"
          >
            Sign in <ArrowRight className="w-4 h-4" />
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register