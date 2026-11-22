"use server";
import { TCreateOrderParams } from "@/app/types";
import { EOrderStatus } from "@/app/types/enums";
import Course from "@/database/course.model";
import Order from "@/database/order.model";
import User from "@/database/user.model";
import { FilterQuery } from "mongoose";
import { revalidatePath } from "next/cache";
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
export async function updateOrder({
  orderId,
  status,
}: {
  orderId: string;
  status: EOrderStatus;
}) {
  try {
    connectionToDatabase();
    const findOrder = await Order.findById(orderId)
      .populate({
        path: "course",
        model: Course,
        select: "_id",
      })
      .populate({
        path: "user",
        model: User,
        select: "_id",
      });
    if (!findOrder) return;
    if (findOrder.status === EOrderStatus.CANCELED) return;
    const findUser = await User.findById(findOrder.user._id);
    await Order.findByIdAndUpdate(orderId, {
      status,
    });
    if (
      status === EOrderStatus.COMPLETED &&
      findOrder.status === EOrderStatus.PENDING
    ) {
      findUser.courses.push(findOrder.course._id);
      await findUser.save();
    }
    if (
      status === EOrderStatus.CANCELED &&
      findOrder.status === EOrderStatus.COMPLETED
    ) {
      findUser.courses = findUser.courses.filter(
        (el: any) => el.toString() !== findOrder.course._id.toString(),
      );
      await findUser.save();
      console.log(findUser);
    }
    revalidatePath("/manage/order");
    return {
      success: true,
    };
  } catch (error) {
    console.log(error);
  }
}
export default async function getOrderDetails({ code }: { code: string }) {
  try {
    connectionToDatabase();
    const order = await Order.findOne({ code }).populate({
      path: "course",
      select: "title",
    });
    return JSON.parse(JSON.stringify(order));
  } catch (error) {
    console.log(error);
  }
}
