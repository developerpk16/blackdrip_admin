export interface ICategories {
  id: string;
  name: string;
  description: string;
}

export interface IProducts {
  id: string;
  name: string;
  size: object;
  status: number;
  material: number;
  gender: number;
  price: number;
  stock: number;
  images: string[];
  category_id: string;
  category:ICategories
}


export interface ProductForm {
  name: string;
  size: string[];
  material: number;
  gender: number;
  price: number;
  stock: number;
  category_id: string;
  description: string;
  images: File[];
}