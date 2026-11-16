"use server";
import { TCreateOrderParams } from "@/app/types";
import Order from "@/database/order.model";
import { connectionToDatabase } from "../mongoose";

export async function createOrder(params: TCreateOrderParams) {
  try {
    connectionToDatabase();
    const newOrder = await Order.create(params);
    return JSON.parse(JSON.stringify(newOrder));
  } catch (error) {
    console.log(error);
  }
}
