import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Mutation to generate upload URL
export const generateUploadUrl = mutation(async (ctx) => {
  return await ctx.storage.generateUploadUrl();
});

// Mutation to create a file entry in the "files" table
export const createFile = mutation({
  args: {
    userEmail: v.string(),           // Use email to find user
    fileName: v.string(),
    storageId: v.id("_storage"),     // Convex storage ID
    fileSize: v.string(),            // Accept formatted string like "152 MB"
    fileType: v.string(),
    createdBy: v.string(),           // Name of the user who uploaded (not an ID)
  },
  handler: async (ctx, args) => {
    // First, find the user by email to get their Convex document ID
    const user = await ctx.db.query("users")
      .filter((q) => q.eq(q.field("email"), args.userEmail))
      .unique();

    if (!user) {
      throw new Error("User not found. Please ensure user is created first.");
    }

    // Get the file URL from storage
    const fileUrl = await ctx.storage.getUrl(args.storageId);

    // Insert the new file record into the "files" table
    const fileId = await ctx.db.insert("files", {
      userId: user._id,               // Use the Convex document ID
      fileName: args.fileName,
      fileUrl: fileUrl || "",         // Permanent URL from Convex storage
      storageId: args.storageId,      // Store the storage ID for future reference
      fileSize: args.fileSize,        // Store the formatted string like "152 MB"
      fileType: args.fileType,
      createdBy: args.createdBy,
            // Initialize as not analyzed
    });

    return { fileId, fileUrl };
  },
});

// Update file with AI analysis results
export const updateFileAnalysis = mutation({
  args: {
    fileId: v.id("files"),
    result: v.string(),        // "AI Image", "Real Image", or "Uncertain"
    overallScore: v.number(),  // Score from 0-100
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.fileId, {
      result: args.result,
      overallScore: args.overallScore,
    });
    return { success: true };
  },
});


// Get file by ID with analysis results
export const getFileById = query({
  args: { fileId: v.id("files") },
  handler: async (ctx, args) => {
    const file = await ctx.db.get(args.fileId);
    if (!file) return null;

    return file;
  },
});

// Get all files for a user
export const getUserFiles = query({
  args: { userEmail: v.string() },
  handler: async (ctx, args) => {
    // Get user by email
    const user = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), args.userEmail))
      .first();

    if (!user) return [];

    // Get user's files
    const files = await ctx.db
      .query("files")
      .filter((q) => q.eq(q.field("userId"), user._id))
      .order("desc")
      .collect();

    return files;
  },
});
