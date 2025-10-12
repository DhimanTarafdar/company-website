import { connectToDatabase } from "@/lib/mongodb";
import Contact from "@/models/contact.model";


// GET /api/contact?search=Maruf&status=checked&sort=newest&page=1&limit=10
export async function GET(req) {
    try {
        await connectToDatabase();

        // Extract query params
        const { searchParams } = new URL(req.url);
        const search = searchParams.get("search") || "";
        const status = searchParams.get("status"); // "checked" | "unchecked"
        const sort = searchParams.get("sort"); // "newest" | "oldest"
        const page = parseInt(searchParams.get("page") || "1", 10); // default 1
        const limit = parseInt(searchParams.get("limit") || "10", 10); // default 10

        // Build filter object
        const filter = {};

        // 🔹 Status filter
        if (status === "checked" || status === "unchecked") {
            filter.status = status;
        }

        // 🔹 Search filter (fullName, email, mobile)
        if (search) {
            filter.$or = [
                { fullName: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { mobile: { $regex: search, $options: "i" } },
            ];
        }

        // 🔹 Sorting
        let sortOption = { createdAt: -1 }; // default newest first
        if (sort === "oldest") {
            sortOption = { createdAt: 1 };
        }

        // 🔹 Pagination
        const skip = (page - 1) * limit;

        const [contacts, total] = await Promise.all([
            Contact.find(filter).sort(sortOption).skip(skip).limit(limit),
            Contact.countDocuments(filter),
        ]);

        const totalPages = Math.ceil(total / limit);

        return Response.json(
            {
                status: "success",
                data: contacts,
                pagination: {
                    total,
                    page,
                    limit,
                    totalPages,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1,
                },
            },
            { status: 200 }
        );
    } catch (error) {
        return Response.json(
            { status: "error", message: error.message },
            { status: 500 }
        );
    }
}

// POST → create a new contact message
export async function POST(req) {
    try {
        await connectToDatabase();

        const body = await req.json();
        const { fullName, email, mobile, message } = body;

        // 🔹 Basic validation
        if (!fullName || !email || !mobile || !message) {
            return Response.json(
                { status: "error", message: "All fields are required." },
                { status: 400 }
            );
        }

        // 🔹 Create contact
        const contact = await Contact.create({
            fullName,
            email,
            mobile,
            message,
        });

        return Response.json(
            {
                status: "success",
                message: "Contact message created successfully.",
                data: contact,
            },
            { status: 201 }
        );
    } catch (error) {
        return Response.json(
            { status: "error", message: error.message },
            { status: 500 }
        );
    }
}