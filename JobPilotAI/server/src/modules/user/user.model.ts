import { Schema, model, HydratedDocument } from "mongoose";

export interface IUser {
    fullName: string;
    email: string;
    password: string;

    phone?: string;

    experience?: number;

    currentRole?: string;

    currentCompany?: string;

    currentCTC?: number;

    expectedCTC?: number;

    noticePeriod?: number;

    preferredLocations: string[];

    workMode: "Remote" | "Hybrid" | "Onsite";

    profileSummary?: string;

    github?: string;

    linkedin?: string;

    portfolio?: string;

    isActive: boolean;

    createdAt: Date;

    updatedAt: Date;
}

export type UserDocument = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            required: true,
        },

        phone: String,

        experience: Number,

        currentRole: String,

        currentCompany: String,

        currentCTC: Number,

        expectedCTC: Number,

        noticePeriod: Number,

        preferredLocations: {
            type: [String],
            default: [],
        },

        workMode: {
            type: String,
            enum: ["Remote", "Hybrid", "Onsite"],
            default: "Remote",
        },

        profileSummary: String,

        github: String,

        linkedin: String,

        portfolio: String,

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

export const User = model<IUser>("User", userSchema);