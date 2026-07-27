import { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase/config'
import { setUser } from '../redux/slices/authSlice'
import { setCart, subscribeToCart } from '../redux/slices/cartSlice'

export const useAuth = () => {
  const dispatch = useDispatch()
  const hasProcessed = useRef(false)
  const currentUid = useRef(null)

  useEffect(() => {
    let unsubscribeCart = null

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      // If same user already processed, skip to avoid duplicate dispatches
      if (firebaseUser && hasProcessed.current && currentUid.current === firebaseUser.uid) {
        console.log('Same user already processed, skipping')
        return
      }

      // Cleanup previous cart subscription
      if (unsubscribeCart) {
        unsubscribeCart()
        unsubscribeCart = null
      }

      if (firebaseUser) {
        // Only process if different user or first time
        if (currentUid.current !== firebaseUser.uid) {
          currentUid.current = firebaseUser.uid
          hasProcessed.current = true

          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
          const userData = userDoc.data()

          dispatch(setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
            role: userData?.role || 'customer'
          }))

          // Subscribe to cart updates
          unsubscribeCart = dispatch(subscribeToCart(firebaseUser.uid))
        }
      } else {
        // User logged out - reset everything
        hasProcessed.current = false
        currentUid.current = null
        dispatch(setUser(null))
        dispatch(setCart({ items: [], totalAmount: 0 }))
      }
    })

    return () => {
      unsubscribe()
      if (unsubscribeCart) {
        unsubscribeCart()
      }
    }
  }, [dispatch])

  return null
}