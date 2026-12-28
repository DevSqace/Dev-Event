import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

import connectDB from "@/lib/mongodb";
import Event from "@/database/event.model";

// Accepts a JSON array string ('["a","b"]') or a plain list ('a, b' or 'a | b')
function toArray(value: FormDataEntryValue | null): string[] {
    if (typeof value !== "string" || !value.trim()) return [];

    const trimmed = value.trim();

    if (trimmed.startsWith("[")) {
        let parsed: unknown;
        try {
            parsed = JSON.parse(trimmed);
        } catch {
            throw new Error("Invalid JSON array: check for trailing commas or curly quotes");
        }
        if (!Array.isArray(parsed)) throw new Error("Expected a JSON array");
        return parsed.map((v) => String(v).trim());
    }

    return trimmed
        .split(/[,\n]/)
        .map((v) => v.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
}

export async function POST(req: NextRequest) {
    try {
        await connectDB();

        const formData = await req.formData();

        const file = formData.get("image");

        if (!(file instanceof File)) {
            return NextResponse.json({ message: "Image file is required" }, { status: 400 });
        }

        let tags = JSON.parse(formData.get('tags')as string)
        let agenda = JSON.parse(formData.get('agenda') as string)



        // Build the event object from the form fields (everything except the image file)
        const event: Record<string, unknown> = {};
        for (const [key, value] of formData.entries()) {
            if (key !== "image") event[key] = value;
        }

        event.tags = toArray(formData.get("tags"));
        event.agenda = toArray(formData.get("agenda"));

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
            cloudinary.uploader
                .upload_stream({ resource_type: "image", folder: "DevEvent" }, (error, result) => {
                    if (error || !result) return reject(error ?? new Error("Cloudinary upload failed"));
                    resolve(result as { secure_url: string });
                })
                .end(buffer);
        });

        event.image = uploadResult.secure_url;

        const createdEvent = await Event.create({
            ...event,
            tags: tags,
            agenda: agenda,
        });

        return NextResponse.json(
            { message: "Event created successfully", event: createdEvent },
            { status: 201 }
        );
    } catch (e) {
        console.error(e);

        // Mongoose validation errors are the client's fault, so return 400
        if (e instanceof Error && e.name === "ValidationError") {
            return NextResponse.json(
                { message: "Validation failed", error: e.message },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { message: "Event Creation Failed", error: e instanceof Error ? e.message : "Unknown" },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        await connectDB();

        const events= await Event.find().sort({ createdAt: -1 });

        return NextResponse.json({ message: 'Event fetched successfully', events}, { status: 200 });

    } catch (e) {
        return NextResponse.json({ message: 'Event fetching failed', error: e },{ status: 500 });
    }
}