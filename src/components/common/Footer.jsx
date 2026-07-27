// // src/components/common/Footer.jsx
// import { Link } from 'react-router-dom'
// import { Mail, Phone, MapPin, Leaf } from 'lucide-react'

// const Footer = () => {
//   const currentYear = new Date().getFullYear()

//   const footerLinks = {
//     shop: [
//       { to: '/products', label: 'All Teas' },
//       { to: '/products?category=green', label: 'Green Tea' },
//       { to: '/products?category=black', label: 'Black Tea' },
//       { to: '/products?category=herbal', label: 'Herbal Blends' },
//       { to: '/subscriptions', label: 'Subscriptions' },
//     ],
//     company: [
//       { to: '/about', label: 'Our Story' },
//       { to: '/about#sourcing', label: 'Sourcing' },
//       { to: '/about#sustainability', label: 'Sustainability' },
//       { to: '/blog', label: 'Blog' },
//     ],
//     support: [
//       { to: '/contact', label: 'Contact Us' },
//       { to: '/faq', label: 'FAQ' },
//       { to: '/shipping', label: 'Shipping Info' },
//       { to: '/returns', label: 'Returns Policy' },
//     ],
//   }

//   return (
//     <footer className="bg-bg-card border-t border-border mt-16">
//       <div className="max-w-7xl mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
//           {/* Brand Column */}
//           <div className="lg:col-span-2">
//             <Link to="/" className="flex items-center gap-2 mb-4">
//               <span className="text-2xl">🍃</span>
//               <span className="text-xl font-bold bg-gradient-to-r from-accent to-primary-light bg-clip-text text-transparent">
//                 Steep & Soothe
//               </span>
//             </Link>
//             <p className="text-text-muted text-sm leading-relaxed mb-6 max-w-sm">
//               Curating the finest artisan teas and wellness blends from around the world. 
//               Every cup tells a story of tradition, craftsmanship, and mindful living.
//             </p>
            
//             {/* Contact Info */}
//             <div className="space-y-3">
//               <div className="flex items-center gap-3 text-sm text-text-muted">
//                 <Mail className="w-4 h-4 text-primary-light" />
//                 usmnusmi@gmail.com
//               </div>
//               <div className="flex items-center gap-3 text-sm text-text-muted">
//                 <Phone className="w-4 h-4 text-primary-light" />
//                 +923248496838
//               </div>
//               <div className="flex items-center gap-3 text-sm text-text-muted">
//                 <MapPin className="w-4 h-4 text-primary-light" />
//                 123 Tea Garden Lane, Portland, OR
//               </div>
//             </div>
//           </div>

//           {/* Shop Links */}
//           <div>
//             <h3 className="font-semibold text-text mb-4">Shop</h3>
//             <ul className="space-y-2.5">
//               {footerLinks.shop.map((link) => (
//                 <li key={link.to}>
//                   <Link
//                     to={link.to}
//                     className="text-sm text-text-muted hover:text-accent transition-colors"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Company Links */}
//           <div>
//             <h3 className="font-semibold text-text mb-4">Company</h3>
//             <ul className="space-y-2.5">
//               {footerLinks.company.map((link) => (
//                 <li key={link.to}>
//                   <Link
//                     to={link.to}
//                     className="text-sm text-text-muted hover:text-accent transition-colors"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Support Links */}
//           <div>
//             <h3 className="font-semibold text-text mb-4">Support</h3>
//             <ul className="space-y-2.5">
//               {footerLinks.support.map((link) => (
//                 <li key={link.to}>
//                   <Link
//                     to={link.to}
//                     className="text-sm text-text-muted hover:text-accent transition-colors"
//                   >
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Newsletter */}
//         <div className="mt-12 pt-8 border-t border-border">
//           <div className="flex flex-col md:flex-row items-center justify-between gap-6">
//             <div>
//               <h4 className="font-semibold text-text mb-1">Join Our Tea Circle</h4>
//               <p className="text-sm text-text-muted">Get brewing tips, new arrivals, and exclusive offers.</p>
//             </div>
//             <form className="flex gap-2 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="flex-1 md:w-64 px-4 py-2.5 bg-bg-dark border border-border rounded-lg text-sm text-text placeholder-text-muted focus:border-primary-light focus:outline-none"
//               />
//               <button
//                 type="submit"
//                 className="px-6 bg-green-400 cursor-pointer py-2.5 bg-primary hover:bg-primary-light text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
//               >
//                 Subscribe
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* Bottom Bar */}
//         <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
//           <p className="text-sm text-text-muted">
//             © {currentYear} Steep & Soothe. All rights reserved.
//           </p>
          
//           <div className="flex items-center gap-6">
//             <a href="#" className="text-text-muted hover:text-accent transition-colors">
//               {/* <Instagram className="w-5 h-5" /> */}
//             </a>
//             <a href="#" className="text-text-muted hover:text-accent transition-colors">
//               {/* <Twitter className="w-5 h-5" /> */}
//             </a>
//             <a href="#" className="text-text-muted hover:text-accent transition-colors">
//               {/* <Facebook className="w-5 h-5" /> */}
//             </a>
//           </div>

//           <div className="flex items-center gap-4 text-sm text-text-muted">
           
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }

// export default Footer
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Leaf } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { to: '/products', label: 'All Teas' },
      { to: '/products?category=green', label: 'Green Tea' },
      { to: '/products?category=black', label: 'Black Tea' },
      { to: '/products?category=herbal', label: 'Herbal Blends' },
      { to: '/subscriptions', label: 'Subscriptions' },
    ],
    company: [
      { to: '/about', label: 'Our Story' },
      { to: '/about#sourcing', label: 'Sourcing' },
      { to: '/about#sustainability', label: 'Sustainability' },
      { to: '/blog', label: 'Blog' },
    ],
    support: [
      { to: '/contact', label: 'Contact Us' },
      { to: '/faq', label: 'FAQ' },
      { to: '/shipping', label: 'Shipping Info' },
      { to: '/returns', label: 'Returns Policy' },
    ],
  }

  return (
    <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 mt-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🍃</span>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-amber-400 bg-clip-text text-transparent">
                Steep & Soothe
              </span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Curating the finest artisan teas and wellness blends from around the world. 
              Every cup tells a story of tradition, craftsmanship, and mindful living.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <Mail className="w-4 h-4 text-amber-500" />
                usmnusmi@gmail.com
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <Phone className="w-4 h-4 text-amber-500" />
                +923248496838
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                <MapPin className="w-4 h-4 text-amber-500" />
                123 Tea Garden Lane, Portland, OR
              </div>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Shop</h3>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Company</h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Support</h3>
            <ul className="space-y-2.5">
              {footerLinks.support.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-slate-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-1">Join Our Tea Circle</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400">Get brewing tips, new arrivals, and exclusive offers.</p>
            </div>
            <form className="flex gap-2 w-full md:w-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-64 px-4 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500 focus:border-amber-500 focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {currentYear} Steep & Soothe. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors">
              {/* Instagram icon */}
            </a>
            <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors">
              {/* Twitter icon */}
            </a>
            <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-amber-500 dark:hover:text-amber-400 transition-colors">
              {/* Facebook icon */}
            </a>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
           
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer