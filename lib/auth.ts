import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is required");
}

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db("salora");

export const auth = betterAuth({
    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",
    secret: process.env.BETTER_AUTH_SECRET,
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
            scope: ["openid", "email", "profile"],
        },
    },
    user: {
        modelName: "users",
        additionalFields: {
            role: {
                type: "string",
                defaultValue: "customer",
                input: false,
            },
            isBlocked: {
                type: "boolean",
                defaultValue: false,
                input: false,
            },
        },
    },
    database: mongodbAdapter(db),
    plugins: [jwt()],
});