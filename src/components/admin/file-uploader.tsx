'use client';

import { useState, useEffect } from 'react';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useFirebaseApp } from '@/firebase';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { UploadCloud, CheckCircle, File as FileIcon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

type FileUploaderProps = {
  onUpload: (url: string) => void;
  fileType: 'image' | 'application/pdf';
  currentValue?: string;
};

export function FileUploader({ onUpload, fileType, currentValue }: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(currentValue || null);

  useEffect(() => {
    setUploadedUrl(currentValue || null);
  }, [currentValue]);


  const firebaseApp = useFirebaseApp();
  const storage = getStorage(firebaseApp);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setUploadedUrl(null); // Reset when a new file is selected
      handleUpload(selectedFile); // Automatically start upload
    }
  };

  const handleUpload = async (fileToUpload: File) => {
    if (!fileToUpload) return;

    setUploading(true);
    setProgress(0);

    const storageRef = ref(storage, `uploads/${Date.now()}-${fileToUpload.name}`);
    const uploadTask = uploadBytesResumable(storageRef, fileToUpload);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setProgress(progress);
      },
      (error) => {
        setUploading(false);
        toast({
            variant: "destructive",
            title: "فشل الرفع",
            description: error.message,
        });
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          onUpload(downloadURL);
          setUploadedUrl(downloadURL);
          setUploading(false);
          setFile(null);
           toast({
            title: "اكتمل الرفع",
            description: "تم رفع الملف بنجاح.",
        });
        });
      }
    );
  };
  
  const fileInputId = `file-upload-${Math.random()}`;

  if (uploading) {
    return (
        <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground">جاري الرفع... {Math.round(progress)}%</p>
        </div>
    )
  }

  if (uploadedUrl) {
    return (
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span className="font-medium">تم رفع الملف</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => {
                setUploadedUrl(null);
                setFile(null);
                // Optionally trigger form state reset if needed, but the form already holds the value
            }}>
                تغيير الملف
            </Button>
        </div>
    )
  }

  return (
    <div>
        <Button asChild variant="outline">
            <label htmlFor={fileInputId} className="cursor-pointer">
                <UploadCloud className="ml-2 h-4 w-4" />
                اختر ملفًا
            </label>
        </Button>
        <Input 
            id={fileInputId}
            type="file" 
            onChange={handleFileChange} 
            accept={fileType === 'image' ? 'image/*' : '.pdf'} 
            disabled={uploading}
            className="sr-only"
        />
    </div>
  );
}
