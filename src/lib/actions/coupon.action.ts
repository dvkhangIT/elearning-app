"use server";

import Coupon from "@/database/coupon.model";
import { connectionToDatabase } from "../mongoose";

export async function createCoupon(params: any) {
  try {
    connectionToDatabase();
    const newCoupon = Coupon.create();
    return JSON.parse(JSON.stringify(newCoupon));
  } catch (error) {
    console.log(error);
  }
}
