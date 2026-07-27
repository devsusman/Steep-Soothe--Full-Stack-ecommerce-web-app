// // src/pages/customer/Login.jsx
// import { useEffect } from 'react'
// import { useForm } from 'react-hook-form'
// import { zodResolver } from '@hookform/resolvers/zod'
// import { z } from 'zod'
// import { useDispatch, useSelector } from 'react-redux'
// import { useNavigate, Link, useLocation } from 'react-router-dom'
// import { loginUser, googleSignIn } from '../../redux/slices/authSlice'
// import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react'

// const loginSchema = z.object({
//   email: z.string().email('Invalid email address'),
//   password: z.string().min(1, 'Password is required'),
// })

// const Login = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const { loading, error, isAuthenticated, isAdmin } = useSelector((state) => state.auth)
  
//   const { register, handleSubmit, formState: { errors } } = useForm({
//     resolver: zodResolver(loginSchema)
//   })

//   // Redirect if already authenticated
//   useEffect(() => {
//     if (isAuthenticated) {
//       if (isAdmin) {
//         navigate('/admin/dashboard', { replace: true })
//       } else {
//         const from = location.state?.from?.pathname || '/'
//         navigate(from, { replace: true })
//       }
//     }
//   }, [isAuthenticated, isAdmin, navigate, location])

//   const onSubmit = async (data) => {
//     const result = await dispatch(loginUser({
//       email: data.email,
//       password: data.password,
//     }))
    
//     // If there was an error, it will be in result.error
//     // The redirect will happen in the useEffect above
//     if (result.error) {
//       console.error('Login error:', result.error)
//     }
//   }

//   const handleGoogleSignIn = async () => {
//     const result = await dispatch(googleSignIn())
    
//     if (result.error) {
//       console.error('Google sign in error:', result.error)
//     }
//     // The redirect will happen in the useEffect above
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center px-4">
//       <div className="w-full max-w-md">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <h1 className="text-3xl font-bold text-accent mb-2">Welcome Back</h1>
//           <p className="text-text-muted">Sign in to your Steep & Soothe account</p>
//         </div>

//         {/* Login Form */}
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
//           {/* Email Field */}
//           <div>
//             <label className="block text-sm font-medium text-text mb-2">
//               Email Address
//             </label>
//             <div className="relative">
//               <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
//               <input
//                 type="email"
//                 {...register('email')}
//                 placeholder="you@example.com"
//                 className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-lg text-text placeholder-text-muted focus:border-primary-light focus:outline-none focus:ring-1 focus:ring-primary-light transition-colors"
//               />
//             </div>
//             {errors.email && (
//               <p className="text-danger text-sm mt-1.5">{errors.email.message}</p>
//             )}
//           </div>

//           {/* Password Field */}
//           <div>
//             <label className="block text-sm font-medium text-text mb-2">
//               Password
//             </label>
//             <div className="relative">
//               <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
//               <input
//                 type="password"
//                 {...register('password')}
//                 placeholder="Enter your password"
//                 className="w-full pl-11 pr-4 py-3 bg-bg-card border border-border rounded-lg text-text placeholder-text-muted focus:border-primary-light focus:outline-none focus:ring-1 focus:ring-primary-light transition-colors"
//               />
//             </div>
//             {errors.password && (
//               <p className="text-danger text-sm mt-1.5">{errors.password.message}</p>
//             )}
//           </div>

//           {/* Forgot Password Link */}
//           <div className="flex justify-end">
//             <Link 
//               to="/forgot-password"
//               className="text-sm text-primary-light hover:text-accent transition-colors"
//             >
//               Forgot password?
//             </Link>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="bg-danger/10 border border-danger/30 rounded-lg px-4 py-3">
//               <p className="text-danger text-sm">{error}</p>
//             </div>
//           )}

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full pointer:cursor flex items-center justify-center gap-2 py-3 bg-red-500 bg-primary hover:bg-primary-light text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? (
//               <>
//                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//                 Signing in...
//               </>
//             ) : (
//               <>
//                 <LogIn className=""/>
//                 Sign In
//               </>
//             )}
//           </button>
//         </form>

//         {/* Divider */}
//         <div className="flex items-center gap-4 my-6">
//           <div className="flex-1 h-px bg-border" />
//           <span className="text-text-muted text-sm">or continue with</span>
//           <div className="flex-1 h-px bg-border" />
//         </div>

//         {/* Google Sign-In */}
//         <button
//           onClick={handleGoogleSignIn}
//           disabled={loading}
//           className="w-full bg-green-200 flex items-center justify-center gap-3 py-3 bg-bg-card border border-border hover:border-accent rounded-lg text-text font-medium transition-colors disabled:opacity-50"
//         >
//           <svg className="w-5 h-5" viewBox="0 0 48 48">
//             <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
//             <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
//             <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
//             <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
//           </svg>
//           Sign in with Google
//         </button>

//         {/* Register Link */}
//         <p className="text-center text-text-muted mt-6">
//           Don't have an account?{' '}
//           <Link 
//             to="/register"
//             className="text-primary-light hover:text-accent font-medium transition-colors inline-flex items-center gap-1"
//           >
//             Create one <ArrowRight className="w-4 h-4" />
//           </Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Login 

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { loginUser, googleSignIn } from '../../redux/slices/authSlice'
import { LogIn, Mail, Lock, ArrowRight } from 'lucide-react'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const { loading, error, isAuthenticated, isAdmin } = useSelector((state) => state.auth)
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(loginSchema)
  })

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      if (isAdmin) {
        navigate('/admin/dashboard', { replace: true })
      } else {
        const from = location.state?.from?.pathname || '/'
        navigate(from, { replace: true })
      }
    }
  }, [isAuthenticated, isAdmin, navigate, location])

  const onSubmit = async (data) => {
    const result = await dispatch(loginUser({
      email: data.email,
      password: data.password,
    }))
    
    if (result.error) {
      console.error('Login error:', result.error)
    }
  }

  const handleGoogleSignIn = async () => {
    const result = await dispatch(googleSignIn())
    
    if (result.error) {
      console.error('Google sign in error:', result.error)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-amber-600 dark:text-amber-400 mb-2">Welcome Back</h1>
          <p className="text-gray-600 dark:text-gray-400">Sign in to your Steep & Soothe account</p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
              <input
                type="email"
                {...register('email')}
                placeholder="you@example.com"
                className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1.5">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
              <input
                type="password"
                {...register('password')}
                placeholder="Enter your password"
                className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors"
              />
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1.5">{errors.password.message}</p>
            )}
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end">
            <Link 
              to="/forgot-password"
              className="text-sm text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              Forgot password?
            </Link>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg px-4 py-3">
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Sign In
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
          <span className="text-gray-500 dark:text-gray-400 text-sm">or continue with</span>
          <div className="flex-1 h-px bg-gray-200 dark:bg-slate-700" />
        </div>

        {/* Google Sign-In */}
        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 py-3 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 rounded-lg text-gray-700 dark:text-gray-200 font-medium transition-colors disabled:opacity-50"
        >
          <svg className="w-5 h-5" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" />
          </svg>
          Sign in with Google
        </button>

        {/* Register Link */}
        <p className="text-center text-gray-600 dark:text-gray-400 mt-6">
          Don't have an account?{' '}
          <Link 
            to="/register"
            className="text-amber-500 hover:text-amber-600 dark:hover:text-amber-400 font-medium transition-colors inline-flex items-center gap-1"
          >
            Create one <ArrowRight className="w-4 h-4" />
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login