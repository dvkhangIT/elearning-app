"use server";
import { TCreateOrderParams } from "@/app/types";
import Course from "@/database/course.model";
import Order from "@/database/order.model";
import User from "@/database/user.model";
import { FilterQuery } from "mongoose";
import { connectionToDatabase } from "../mongoose";

export async function fetchOrder(params: any) {
  try {
    connectionToDatabase();
    const { page = 1, limit = 10, search, status } = params;
    const skip = (page - 1) * limit;
    const query: FilterQuery<typeof Course> = {};
    if (search) {
      query.$or = [{ code: { $regex: search, $options: "i" } }];
    }
    if (status) {
      query.status = status;
    }
    const orders = await Order.find(query)
      .skip(skip)
      .limit(limit)
      .populate({
        model: Course,
        select: "title",
        path: "course",
      })
      .populate({
        path: "user",
        select: "name",
        model: User,
      });
    return orders;
  } catch (error) {
    console.log(error);
  }
}
export async function createOrder(params: TCreateOrderParams) {
  try {
    connectionToDatabase();
    const newOrder = await Order.create(params);
    return JSON.parse(JSON.stringify(newOrder));
  } catch (error) {
    console.log(error);
  }
}
