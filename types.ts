
export enum ServiceType {
  SOUND = 'Sound Systems',
  SOLAR = 'Solar Energy',
  FURNITURE = 'Modern Furniture',
  INTERIOR = 'Interior Decoration'
}

export interface Service {
  id: string;
  type: ServiceType;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  category: ServiceType;
  description: string;
  imageUrl: string;
  year: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  category: string;
}

export interface Product {
  id: string;
  name: string;
  category: ServiceType;
  price: number;
  description: string;
  imageUrl: string;
}
