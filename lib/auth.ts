import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
    throw new Error("MONGODB_URI is required");
}

const globalForMongo = globalThis as typeof globalThis & {
    __saloraMongoClient?: MongoClient;
    __saloraMongoPromise?: Promise<MongoClient>;
};

const client =
    globalForMongo.__saloraMongoClient ??
    new MongoClient(mongoUri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 30000,
        connectTimeoutMS: 30000,
    });

if (!globalForMongo.__saloraMongoClient) {
    globalForMongo.__saloraMongoClient = client;
}

export function ensureMongoConnected(): Promise<MongoClient> {
    if (!globalForMongo.__saloraMongoPromise) {
        globalForMongo.__saloraMongoPromise = client.connect().catch((err) => {
            globalForMongo.__saloraMongoPromise = undefined;
            throw err;
        });
    }
    return globalForMongo.__saloraMongoPromise;
}

// Kick off connection immediately on cold start without blocking ESM evaluation
void ensureMongoConnected().catch(() => undefined);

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
    database: mongodbAdapter(db, { client }),
    plugins: [jwt()],
});
