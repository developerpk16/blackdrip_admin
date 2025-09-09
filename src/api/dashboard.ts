import { ICount, OrderStatus } from "../models";
import { OrderType } from "../models/enums/OrderType.enum";
import API from "./axios";

const BASE_URL = `http://127.0.0.1:4000`;

export const getOrderCount = async () => {
  const RESPONSE = await API.get(
    `${BASE_URL}/orders/count?where={"deleted":false}`
  );
  return RESPONSE.data.data as ICount;
};

export const getProductCount = async () => {
  const RESPONSE = await API.get(
    `${BASE_URL}/products/count?where={"deleted":false}`
  );
  return RESPONSE.data.data as ICount;
};

export const getTodayOrders = async () => {
  const RESPONSE = await API.get(`${BASE_URL}/orders?type=${OrderType.TODAY}`);
};
