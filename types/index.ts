export interface Video {
  id: string;
  title: string;
  description: string | null;
  publicId: string;
  originalSize: string;
  compressed: string;
  duration: number;
  createdAt: string;
  updateAt: string;
}

