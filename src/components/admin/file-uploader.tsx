
'use client';

import { useState } from 'react';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { useFirebaseApp } from '@/firebase';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { UploadCloud } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

type FileUploaderProps = {
  onUpload: (url: string) => void;
  fileType: 'image' | 'application/pdf';
};

export function FileUploader({ onUpload, fileType }: FileUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);

  const firebaseApp = useFirebaseApp();
  const storage = getStorage(firebaseApp);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setProgress(0);

    const storageRef = ref(storage, `uploads/${Date.now()}-${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);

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

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input type="file" onChange={handleFileChange} accept={fileType === 'image' ? 'image/*' : '.pdf'} disabled={uploading} />
        <Button onClick={handleUpload} disabled={!file || uploading}>
          <UploadCloud className="ml-2 h-4 w-4" />
          {uploading ? 'جاري الرفع...' : 'رفع الملف'}
        </Button>
      </div>
      {uploading && <Progress value={progress} className="w-full" />}
    </div>
  );
}
