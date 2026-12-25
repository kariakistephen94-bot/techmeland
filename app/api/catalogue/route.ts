import { NextResponse } from "next/server";
import { getProducts } from "@/lib/catalogue";

/** The public catalogue, for the search box. */
export const revalidate = 300;
export const GET = async () => NextResponse.json(await getProducts());
