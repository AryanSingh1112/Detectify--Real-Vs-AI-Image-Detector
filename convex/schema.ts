import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    // convex/schema.ts
    users: defineTable({
        userName: v.string(),
        email: v.string(),
        imageUrl: v.string(),
        
    }),


    files: defineTable({
        userId: v.id("users"),
        fileName: v.string(),
        fileUrl: v.string(),
        storageId: v.id("_storage"),
        fileSize: v.string(),          // Store as string like "152 MB"
        fileType: v.string(),
        createdBy: v.string(),
        // AI Analysis fields
        result: v.optional(v.string()), // "AI Image", "Real Image", or "Uncertain"
        overallScore: v.optional(v.number()),
    })
});
