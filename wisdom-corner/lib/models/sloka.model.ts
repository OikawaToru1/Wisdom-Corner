import mongoose, { Schema } from "mongoose";

export const SLOKA_SOURCES = ["Bhagavad-gītā", "Śrīmad-Bhāgavatam"] as const;

const slokaSchema = new Schema(
  {
    source: { type: String, enum: SLOKA_SOURCES, required: true, index: true },
    reference: { type: String, required: true, unique: true, trim: true }, // "Bhagavad-gītā 2.13"
    devanagari: { type: String, required: true },
    transliteration: { type: String, required: true },
    translation: { type: String, required: true },
    theme: { type: String, required: true, trim: true, index: true },
  },
  { timestamps: true },
);

export const Sloka =
  mongoose.models.Sloka || mongoose.model("Sloka", slokaSchema);
