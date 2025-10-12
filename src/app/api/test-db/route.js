import { connectToDatabase } from "@/lib/mongodb";

export async function GET() {
    try {
        await connectToDatabase();
        return Response.json({ status: "success", message: "Connected to MongoDB" });
    } catch (error) {
        return Response.json({ status: "error", message: error.message }, { status: 500 });
    }
}
