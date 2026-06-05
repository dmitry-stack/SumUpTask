export interface Place {
  id: string;
  name: string;
  address: string;
  district: string;
  rating: number;
  reviewsCount: number;
  phone: string;
  website: string;
  priceLevel: string;
  services: string[];
}

export interface EditFormState {
  name: string;
  address: string;
  phone: string;
  website: string;
  priceLevel: string;
  services: string;
}
