// src/utils/cloudinary.js
import axios from 'axios'

// Replace with your Cloudinary cloud name from dashboard
const CLOUDINARY_CLOUD_NAME = 'puz0foyt' // e.g., 'd12345abc'
const CLOUDINARY_UPLOAD_PRESET = 'steep-soothe' // Your preset name

export const uploadToCloudinary = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
  formData.append('folder', 'steep-soothe/products') // Matches your asset folder
  
  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        // Add timeout for large files
        timeout: 30000,
      }
    )
    return response.data.secure_url
  } catch (error) {
    console.error('Cloudinary upload error:', error.response?.data || error.message)
    throw new Error('Failed to upload image to Cloudinary')
  }
}

export const uploadMultipleToCloudinary = async (files) => {
  const urls = []
  for (const file of files) {
    const url = await uploadToCloudinary(file)
    urls.push(url)
  }
  return urls
}

// Optional: Upload with progress tracking
export const uploadToCloudinaryWithProgress = async (file, onProgress) => {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
  formData.append('folder', 'steep-soothe/products')
  
  try {
    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          )
          if (onProgress) {
            onProgress(percentCompleted)
          }
        },
        timeout: 30000,
      }
    )
    return response.data.secure_url
  } catch (error) {
    console.error('Cloudinary upload error:', error.response?.data || error.message)
    throw new Error('Failed to upload image to Cloudinary')
  }
}