
import { Timestamp } from "firebase/firestore";

export type Story = {
  id: string;
  title: string;
  coverImageURL: string;
  pages: {
    type: 'text' | 'image';
    content: string; 
  }[];
  createdAt: Timestamp;
};

export type ColoringPage = {
    id: string;
    title: string;
    imageURL: string;
    pdfURL: string;
    createdAt: Timestamp;
};

export type Book = {
    id: string;
    title: string;
    description: string;
    coverImageURL: string;
    purchaseURL: string;
    createdAt: Timestamp;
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
