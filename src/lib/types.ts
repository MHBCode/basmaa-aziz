

export type Story = {
  id: string;
  storyID?: string;
  title: string;
  author: string;
  coverImage: string;
  pages: {
    pageNumber: number;
    textContent: string;
  }[];
};

export type ColoringPage = {
    id: string;
    title: string;
    imageURL: string;
    pdfURL: string;
};

export type Book = {
    id: string;
    title: string;
    description: string;
    coverImageURL: string;
    purchaseURL: string;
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
  createdAt: any; 
}
