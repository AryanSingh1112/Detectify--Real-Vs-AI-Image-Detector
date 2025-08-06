import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { formatSize } from '../lib/utils';

interface FileUploaderProps {
  onFileSelect?: (file: File | null) => void;
}

const FileUploader = ({ onFileSelect }: FileUploaderProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const selectedFile = acceptedFiles[0] || null;
      setFile(selectedFile);
      onFileSelect?.(selectedFile);

      if (selectedFile) {
        const url = URL.createObjectURL(selectedFile);
        setPreview(url);
      }
    },
    [onFileSelect]
  );

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const maxFileSize = 200 * 1024 * 1024; // 100MB

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    multiple: false,
    accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] },
  });

  return (
    <div className="w-full gradient-border p-6 rounded-2xl">
      <div
        {...getRootProps()}
        className="cursor-pointer flex flex-col items-center justify-center text-center gap-4 min-h-[350px] border-2 border-dashed border-gray-300 rounded-2xl bg-white hover:bg-gray-50 transition"
      >
        <input {...getInputProps()} />

        {file && preview ? (
          <div
            className="flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={preview}
              alt="uploaded preview"
              className="max-h-[250px] w-auto rounded-lg object-contain"
            />
            <div className="text-center">
              <p className="text-base font-medium text-gray-700 break-all">
                {file.name}
              </p>
              <p className="text-sm text-gray-500">{formatSize(file.size)}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setFile(null);
                setPreview(null);
                onFileSelect?.(null);
              }}
              className="text-sm cursor-pointer font-bold text-red-500 hover:underline"
            >
              Remove 
            </button>
          </div>
        ) : (
          <div className="text-gray-500 space-y-2">
            <img src="/icons/info.svg" alt="upload" className="w-12 h-12 mx-auto" />
            <p className="text-lg">
              <span className="font-semibold text-black">Click to upload</span> or drag and drop
            </p>
            <p className="text-sm">Only JPG or PNG (max {formatSize(maxFileSize)})</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
