
export type Story = {
  id: string;
  title: string;
  coverImageId: string;
  pages: {
    type: 'text' | 'image';
    content: string; // content is text or an image ID from placeholder-images
  }[];
};

export type ColoringPage = {
    id: string;
    title: string;
    thumbnailId: string;
    imageFile: string;
    pdfFile: string;
};

export type Book = {
    id: string;
    title: string;
    description: string;
    coverImageId: string;
    purchaseUrl: string;
};

export type ImagePlaceholder = {
  id: string;
  description?: string;
  imageUrl: string;
  imageHint?: string;
  title?: string;
};

export type Comment = {
  id: string;
  name: string;
  message: string;
  status: 'pending' | 'approved';
  createdAt: any; // Date object or string
}
