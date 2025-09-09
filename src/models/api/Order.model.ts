import { UserRole } from "../enums";

export interface Order {
  id: number;
  status: number;
  name: string;
  price: string;
}