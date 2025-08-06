'use client'

import React from 'react'
import NavBar from './NavBar'
import FileUploader from './FileUploader'
import { useMutation } from 'convex/react'
import { useUser } from '@clerk/nextjs'
import { api } from '@/convex/_generated/api'
import { formatSize } from '@/app/lib/utils'
import { useRouter } from 'next/navigation'

const Upload = () => {
  const [isProcessing, setIsProcessing] = React.useState(false)
  const [statusText, setStatusText] = React.useState('')
  const [file, setFile] = React.useState<File | null>(null)
  const [imageName, setImageName] = React.useState('')

  const createFile = useMutation(api.files.createFile)
  const generateUploadUrl = useMutation(api.files.generateUploadUrl)
  const { user } = useUser()
  const router = useRouter()

  const handleFileSelect = (file: File | null) => {
    setFile(file)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!file || !imageName.trim() || !user) {
      alert('Please fill all fields and ensure you are logged in')
      return
    }

    setIsProcessing(true)
    setStatusText('Uploading your image...')

    try {
      // Step 1: Get upload URL from Convex
      const uploadUrl = await generateUploadUrl()
      
      // Step 2: Upload file to Convex storage
      const uploadResponse = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      })

      if (!uploadResponse.ok) {
        throw new Error('Failed to upload file')
      }

      const uploadResult = await uploadResponse.json()
      const storageId = uploadResult.storageId

      // Step 3: Save file metadata to database
      const result = await createFile({
        userEmail: user.primaryEmailAddress?.emailAddress || '',
        fileName: imageName,
        storageId: storageId,
        fileSize: formatSize(file.size),  // Send formatted string like "152 MB"
        fileType: file.type,
        createdBy: user.fullName || 'Unknown User'
      })

      console.log('File saved successfully:', result)
      
      // Redirect to result page using the file ID
      if (result.fileId) {
        router.push(`/image/${result.fileId}`)
      }
      
      setStatusText('Image uploaded successfully! Ready for analysis.')
      
      // Reset form after successful upload
      setTimeout(() => {
        setFile(null)
        setImageName('')
        setIsProcessing(false)
        setStatusText('')
      }, 2000)

    } catch (error) {
      console.error('Upload failed:', error)
      setStatusText('Upload failed. Please try again.')
      setIsProcessing(false)
    }
  }

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <NavBar />
      <section className="main-section">
        <div className="page-heading py-17">
          <h1>Detect the image and wake up to reality</h1>

          {isProcessing ? (
            <>
              <h2>{statusText}</h2>
              <img src="/images/resume-scan.gif" alt="Analyzing..." className="w-full" />
            </>
          ) : (
            <h2>Drop your image to analyze for AI-generated content with valid reasons.</h2>
          )}

          {!isProcessing && (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
              <div className="form-div">
                <label htmlFor="image-name">Image Name</label>
                <input
                  type="text"
                  id="image-name"
                  name="image-Name"
                  placeholder="Enter a name for your image"
                  value={imageName}
                  onChange={(e) => setImageName(e.target.value)}
                />
              </div>

              <div className="form-div">
                <label htmlFor="uploader">Upload Image</label>
                
                <FileUploader onFileSelect={handleFileSelect} />
              </div>

              <button
                type="submit"
                className="primary-button disabled:opacity-50"
                disabled={!file || !imageName.trim()}
              >
                Analyze Image
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}

export default Upload
