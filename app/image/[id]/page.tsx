import Result from '@/app/components/Result'
import React from 'react'

interface ImagePageProps {
  params: Promise<{
    id: string;
  }>;
}

const Image = async ({ params }: ImagePageProps) => {
  const { id } = await params;
  return (
    <Result fileId={id} />
  )
}

export default Image