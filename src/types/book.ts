export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  genre: string;
  publishedAt: string;
  rating: number;
  reviewCount: number;
  description: string;
  readCount: number;
  createdAt: string;
}

export interface BookFormValues {
  title: string;
  author: string;
  coverUrl: string;
  genre: string;
  publishedAt: string;
  rating: number;
  reviewCount: number;
  description: string;
}

export interface BookFormProps {
  defaultValues?: Partial<BookFormValues>;
  onSubmit: (data: BookFormValues) => void;
  submitLabel?: string;
  isSubmitting?: boolean;
}
