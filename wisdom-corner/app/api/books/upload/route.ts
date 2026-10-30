import {NextResponse} from "next/server";
import connectDB from "@/lib/db";
import {Book} from "@/lib/models/books.model";
import {Chapter} from "@/lib/models/chapters.model";

export async function POST(request: Request){
    const data = await request.json();
    console.log("Received data:", data);

    try{
        await connectDB();
        const book = await Book.findOneAndUpdate({
          title: "Bhagavad Gita As It Is",
          author: "Srila Prabhupada",
        },
        {
            $set: {
                description:
                "Bhagavad Gita As It Is is a translation and commentary on the Bhagavad Gita, a sacred Hindu scripture. It provides insights into the teachings of Lord Krishna and the path of devotion.",
              image:
                "https://krishnastore.com/images/cache/Bhagavad_Gita_1-432x640.webp",
            }
        },
        {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true,
        });

        const chapter = await Chapter.findOneAndUpdate(
          {
            bookId: book._id,
            number: 1,
          },
          {
            $set: {
              title: "Chapter 1: Arjuna's Dilemma",
              questions: [
                {
                  text: "What is the ultimate goal of human life according to Srila Prabhupada?",
                  options: [
                    "Material success",
                    "Spiritual enlightenment",
                    "Service to others",
                    "Self-realization",
                  ],
                  correctAnswer: "Self-realization",
                  explanation:
                    "According to Srila Prabhupada, the ultimate goal of human life is self-realization, which involves understanding one's true spiritual nature and relationship with God.",
                },
                {
                  text: "Who is the main character in the Bhagavad Gita?",
                  options: ["Arjuna", "Krishna", "Bhishma", "Duryodhana"],
                  correctAnswer: "Arjuna",
                  explanation:
                    "Arjuna is the main character in the Bhagavad Gita, a warrior prince who seeks guidance from Lord Krishna on the battlefield of Kurukshetra.",
                },
                {
                  text: "What is the significance of Lord Krishna's teachings in the Bhagavad Gita?",
                  options: [
                    "They provide moral guidance",
                    "They explain the nature of reality",
                    "They offer practical advice for daily life",
                    "All of the above",
                  ],
                  correctAnswer: "All of the above",
                  explanation:
                    "Lord Krishna's teachings in the Bhagavad Gita provide moral guidance, explain the nature of reality, and offer practical advice for living a righteous and fulfilling life.",
                },
                {
                  text: "What is the purpose of the Bhagavad Gita?",
                  options: [
                    "To provide a historical account of the events in Kurukshetra",
                    "To offer a philosophical and spiritual guide for living a meaningful life",
                    "To promote the idea of material success",
                    "To criticize the social structure of ancient India",
                  ],
                  correctAnswer:
                    "To offer a philosophical and spiritual guide for living a meaningful life",
                  explanation:
                    "The purpose of the Bhagavad Gita is to offer a philosophical and spiritual guide for living a meaningful life, providing insights into the nature of reality, the path of devotion, and the ultimate goal of human existence.",
                },
              ],
            },
          },
          {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true,
          },
        );

        await Book.updateOne(
          { _id: book._id },
          { $addToSet: { chapters: chapter._id } }
        );

        

        return NextResponse.json(
            { message: "Book and chapter uploaded successfully" },
            { status: 200 },
          );


    }catch(error){
        console.error("Error uploading book:", error);
        return NextResponse.json(
            { message: "Failed to upload book" },
            { status: 500 },
          );
    }

}