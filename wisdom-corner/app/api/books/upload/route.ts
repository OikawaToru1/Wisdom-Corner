// Testing new data upload dynamically

import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { Book } from "@/lib/models/books.model";
import { Chapter } from "@/lib/models/chapters.model";

const VALID_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

export async function POST(request: Request) {
  try {
    // Optional admin key check (matches your slokas uploader)
    const expectedKey = process.env.ADMIN_API_KEY;
    if (expectedKey && request.headers.get("x-admin-key") !== expectedKey) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Supports { books: [...] }, a single book object, or an array of books
    const books = Array.isArray(body)
      ? body
      : Array.isArray(body?.books)
        ? body.books
        : body?.title
          ? [body]
          : [];

    if (books.length === 0) {
      return NextResponse.json(
        { errors: ["Please provide at least one book in the payload."] },
        { status: 400 },
      );
    }

    await connectDB();

    let booksCount = 0;
    let chaptersCount = 0;
    let questionsCount = 0;

    for (const item of books) {
      if (!item.title || !item.description || !item.image) {
        return NextResponse.json(
          {
            errors: [
              `Book "${item.title || "Untitled"}" is missing title, description, or image.`,
            ],
          },
          { status: 400 },
        );
      }

      if (!VALID_LEVELS.includes(item.level)) {
        return NextResponse.json(
          {
            errors: [
              `Book "${item.title}" must have level set to Beginner, Intermediate, or Advanced.`,
            ],
          },
          { status: 400 },
        );
      }

      const rawChapters = Array.isArray(item.chapters) ? item.chapters : [];
      if (rawChapters.length === 0) {
        return NextResponse.json(
          {
            errors: [`Book "${item.title}" must include at least one chapter.`],
          },
          { status: 400 },
        );
      }

      const author = item.author?.trim() || "Srila Prabhupada";

      // 1. Upsert the Book (same safe pattern as your old script)
      const book = await Book.findOneAndUpdate(
        { title: item.title.trim(), author },
        {
          $set: {
            description: item.description.trim(),
            image: item.image.trim(),
            level: item.level,
          },
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        },
      );

      // 2. Upsert each Chapter linked to book._id
      const chapterIds = [];

      for (const chapterData of rawChapters) {
        const questions = Array.isArray(chapterData.questions)
          ? chapterData.questions
          : [];

        const chapter = await Chapter.findOneAndUpdate(
          {
            bookId: book._id,
            number: Number(chapterData.number),
          },
          {
            $set: {
              title: chapterData.title.trim(),
              questions,
            },
          },
          {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true,
          },
        );

        chapterIds.push(chapter._id);
        questionsCount += questions.length;
      }

      // 3. Sync chapter ObjectIds onto the Book document
      await Book.updateOne(
        { _id: book._id },
        { $set: { chapters: chapterIds } },
      );

      booksCount += 1;
      chaptersCount += chapterIds.length;
    }

    return NextResponse.json(
      {
        message: "Books and chapters uploaded successfully",
        data: { booksCount, chaptersCount, questionsCount },
      },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Error uploading book:", error);
    return NextResponse.json(
      {
        message: "Failed to upload book",
        errors: [error?.message || "Internal server error"],
      },
      { status: 500 },
    );
  }
}



////////////// Below is old code for manual upload, kept for reference. It is commented out and not executed. //////////////



// -----Old manual data upload ---------

// import {NextResponse} from "next/server";
// import connectDB from "@/lib/db";
// import {Book} from "@/lib/models/books.model";
// import {Chapter} from "@/lib/models/chapters.model";


// const chapters = [
//   {
//     number: 1,
//     title: "Religion With No Conception of God?",
//     questions: [
//       {
//         text: "According to Srila Prabhupada, what happens when human society increasingly neglects religion?",
//         options: [
//           "Society automatically becomes peaceful",
//           "People become more like animals",
//           "People develop perfect spiritual understanding",
//           "Material progress stops completely",
//         ],
//         correctAnswer: "People become more like animals",
//         explanation:
//           "Srila Prabhupada explains that religion and qualities such as truthfulness, mercy, and tolerance distinguish human society from animal society. (Srimad-Bhagavatam 12.2.1; Chapter 1)",
//       },
//       {
//         text: "How does Srila Prabhupada respond to the argument that religion has harmed society because it has been misused?",
//         options: [
//           "All religious practices should be abandoned",
//           "Religion should be replaced entirely by science",
//           "Only social service should be accepted as religion",
//           "Genuine religion should be restored rather than rejected",
//         ],
//         correctAnswer:
//           "Genuine religion should be restored rather than rejected",
//         explanation:
//           "He compares misused religion to an eye affected by cataracts: the problem should be corrected, not the eye removed. (Chapter 1, discussion of religion's misuse)",
//       },
//       {
//         text: "According to Srila Prabhupada, what is the real meaning of religion?",
//         options: [
//           "Following the order of God",
//           "Following whatever society accepts",
//           "Performing rituals without understanding God",
//           "Creating one's own moral rules",
//         ],
//         correctAnswer: "Following the order of God",
//         explanation:
//           "Srila Prabhupada explains that just as state law consists of the state's orders, real religion consists of God's orders. (Srimad-Bhagavatam 6.3.19; Chapter 1)",
//       },
//       {
//         text: "What is the central problem with a religious system that has no conception of God?",
//         options: [
//           "It requires too much study",
//           "It encourages people to work",
//           "It lacks an understanding of God's orders",
//           "It focuses too much on spiritual life",
//         ],
//         correctAnswer: "It lacks an understanding of God's orders",
//         explanation:
//           "Without a clear conception of God and His instructions, people may manufacture their own religious principles. (Chapter 1, discussion of genuine religion)",
//       },
//       {
//         text: "Which scripture does Srila Prabhupada quote to describe Govinda's flute, lotus-like eyes, and peacock feather?",
//         options: [
//           "Bhagavad-gita",
//           "Brahma-samhita",
//           "Manu-samhita",
//           "Narada-pancaratra",
//         ],
//         correctAnswer: "Brahma-samhita",
//         explanation:
//           "The quoted verse describes Govinda's personal form, including His flute, lotus-like eyes, peacock feather, and beautiful bluish complexion. (Brahma-samhita 5.30)",
//       },
//     ],
//   },
//   {
//     number: 2,
//     title: "Progressing Beyond “Progress”",
//     questions: [
//       {
//         text: "According to Srila Prabhupada, what is the real purpose of human energy?",
//         options: [
//           "Competing with others for material wealth",
//           "Increasing material comforts without limits",
//           "Avoiding all work and responsibilities",
//           "Advancing in spiritual realization",
//         ],
//         correctAnswer: "Advancing in spiritual realization",
//         explanation:
//           "Human life provides an opportunity to use our greater consciousness for self-realization rather than simply repeating the activities of eating, sleeping, mating, and defending. (Srimad-Bhagavatam 1.5.18; Chapter 2)",
//       },
//       {
//         text: "What does Srila Prabhupada mean by comparing materialistic workers to asses?",
//         options: [
//           "They work hard without understanding the higher purpose of life",
//           "They never perform any useful work",
//           "They are unable to earn money",
//           "They always reject material necessities",
//         ],
//         correctAnswer:
//           "They work hard without understanding the higher purpose of life",
//         explanation:
//           "The ass carries heavy loads for very little reward. Similarly, people may work tirelessly for limited material enjoyment without pursuing self-realization. (Chapter 2, the analogy of the ass)",
//       },
//       {
//         text: "According to Prahlada Maharaja's instruction quoted in the chapter, what should people understand about material happiness?",
//         options: [
//           "It can be permanently increased through hard work",
//           "It is available only to human beings",
//           "A certain amount comes by higher arrangement, just as distress does",
//           "It can be obtained only through renunciation",
//         ],
//         correctAnswer:
//           "A certain amount comes by higher arrangement, just as distress does",
//         explanation:
//           "The chapter explains that material happiness and distress come according to destiny. Therefore, human energy should be directed toward spiritual advancement. (Srimad-Bhagavatam 7.6.3)",
//       },
//       {
//         text: "According to the chapter, how is the Vedic system of social organization meant to serve society?",
//         options: [
//           "By making everyone perform the same occupation",
//           "By connecting occupational duties with the worship of Vishnu or Krishna",
//           "By eliminating spiritual practices",
//           "By encouraging unlimited economic development",
//         ],
//         correctAnswer:
//           "By connecting occupational duties with the worship of Vishnu or Krishna",
//         explanation:
//           "The varnasrama system organizes social and spiritual life with the ultimate goal of worshiping the Supreme Lord. (Bhagavad-gita 4.13; Chapter 2)",
//       },
//       {
//         text: "What does Srila Prabhupada say about the idea that Vedic civilization is fatalistic?",
//         options: [
//           "It rejects every form of endeavor",
//           "It teaches that spiritual progress is impossible",
//           "It considers material wealth the only real progress",
//           "Material destiny generally cannot be changed by ordinary effort, but spiritual advancement is possible through Krishna consciousness",
//         ],
//         correctAnswer:
//           "Material destiny generally cannot be changed by ordinary effort, but spiritual advancement is possible through Krishna consciousness",
//         explanation:
//           "Srila Prabhupada distinguishes material destiny from spiritual progress, which a person can pursue through devotional service. He also explains that Krishna can change destiny for His devotees. (Brahma-samhita 5.54; Chapter 2)",
//       },
//     ],
//   },
//   {
//     number: 3,
//     title: "Concocted Religion",
//     questions: [
//       {
//         text: "What does the term sanatana-dharma mean in the chapter?",
//         options: [
//           "The eternal and universal nature and duty of the living being",
//           "A religion meant only for people born in India",
//           "A temporary system of social rules",
//           "A collection of national customs",
//         ],
//         correctAnswer:
//           "The eternal and universal nature and duty of the living being",
//         explanation:
//           "Srila Prabhupada explains that the living entity, God, and the Lord's abode are eternal. The eternal relationship between the living entity and the Lord is called sanatana-dharma. (Bhagavad-gita 8.20; Chapter 3)",
//       },
//       {
//         text: "According to Srila Prabhupada, what is the practical instruction Krishna gives for following real religion?",
//         options: [
//           "Create new religious principles according to personal preference",
//           "Give up all spiritual practices",
//           "Think of Krishna, become His devotee, worship Him, and offer obeisances",
//           "Focus exclusively on economic development",
//         ],
//         correctAnswer:
//           "Think of Krishna, become His devotee, worship Him, and offer obeisances",
//         explanation:
//           "Krishna gives these instructions as a practical way to cultivate devotion and develop a relationship with Him. (Bhagavad-gita 18.65; Chapter 3)",
//       },
//       {
//         text: "According to the chapter, what is the ultimate instruction given by Krishna regarding all varieties of religion?",
//         options: [
//           "Follow only the traditions of one's birthplace",
//           "Surrender to Krishna alone",
//           "Reject every form of spiritual authority",
//           "Manufacture a new religious system",
//         ],
//         correctAnswer: "Surrender to Krishna alone",
//         explanation:
//           "Srila Prabhupada explains that the ultimate purpose of religious principles is to bring one to Krishna, who instructs everyone to surrender to Him. (Bhagavad-gita 18.66)",
//       },
//       {
//         text: "According to Srila Prabhupada, what determines genuine religious principles?",
//         options: [
//           "Popular opinion",
//           "Personal imagination",
//           "The customs of a particular country alone",
//           "The orders of God",
//         ],
//         correctAnswer: "The orders of God",
//         explanation:
//           "The chapter states that real dharma is established by the Supreme Lord, rather than by independently invented religious rules. (Srimad-Bhagavatam 6.3.19; Chapter 3)",
//       },
//       {
//         text: "According to the chapter, on what basis does Krishna describe the four social divisions?",
//         options: [
//           "Qualities and work",
//           "Family wealth alone",
//           "Birth alone",
//           "Nationality and language",
//         ],
//         correctAnswer: "Qualities and work",
//         explanation:
//           "The chapter refers to Krishna's instruction that the four social divisions are based on qualities and work. (Bhagavad-gita 4.13)",
//       },
//     ],
//   },
//   {
//     number: 4,
//     title: "Caste System Cast Out",
//     questions: [
//       {
//         text: "What is the main difference between the Vedic varnasrama system and the caste system criticized in the chapter?",
//         options: [
//           "Varnasrama rejects all social responsibilities",
//           "The caste system is based entirely on education",
//           "Varnasrama classifies people according to qualities and work, while the criticized caste system assigns status by birth",
//           "Varnasrama allows only one social division",
//         ],
//         correctAnswer:
//           "Varnasrama classifies people according to qualities and work, while the criticized caste system assigns status by birth",
//         explanation:
//           "Srila Prabhupada emphasizes that Krishna describes social divisions according to qualities and work, not merely the family into which someone is born. (Bhagavad-gita 4.13; Chapter 4)",
//       },
//       {
//         text: "Which set of qualities does the chapter associate with a genuine brahmana?",
//         options: [
//           "Wealth, influence, popularity, and physical strength",
//           "Peacefulness, self-control, austerity, purity, tolerance, honesty, knowledge, wisdom, and religiousness",
//           "Business success, ambition, and competition",
//           "Birth in a particular family, regardless of personal qualities",
//         ],
//         correctAnswer:
//           "Peacefulness, self-control, austerity, purity, tolerance, honesty, knowledge, wisdom, and religiousness",
//         explanation:
//           "Srila Prabhupada quotes Krishna's description of brahminical qualities and explains that people should be trained to develop them. (Bhagavad-gita 18.42; Chapter 4)",
//       },
//       {
//         text: "According to the chapter, what should be done to develop genuine brahmanas and kshatriyas?",
//         options: [
//           "Determine their roles exclusively by their parents' occupations",
//           "Abolish all education related to social duties",
//           "Give everyone the same occupational responsibility",
//           "Educate and train people according to their qualities and work",
//         ],
//         correctAnswer:
//           "Educate and train people according to their qualities and work",
//         explanation:
//           "The chapter advocates identifying people's actual qualities and propensities and training them for suitable responsibilities. (Chapter 4, discussion of training according to qualities and work)",
//       },
//       {
//         text: "What is one benefit of organizing society according to people's natural qualities and duties?",
//         options: [
//           "The whole social body can function harmoniously",
//           "Everyone becomes wealthy immediately",
//           "All differences in ability disappear",
//           "Spiritual education becomes unnecessary",
//         ],
//         correctAnswer: "The whole social body can function harmoniously",
//         explanation:
//           "Srila Prabhupada compares society to a body with a brain, arms, belly, and legs. Different functions are necessary for the whole body to work properly. (Chapter 4, analogy of the social body)",
//       },
//       {
//         text: "According to the chapter, who can take up Krishna consciousness?",
//         options: [
//           "Only people born into brahmana families",
//           "Only people belonging to one religious community",
//           "People from all groups of human society",
//           "Only people who have never performed material work",
//         ],
//         correctAnswer: "People from all groups of human society",
//         explanation:
//           "Srila Prabhupada describes devotees from different backgrounds joining the Krishna consciousness movement and explains that spiritual practice is open to everyone. (Chapter 4, discussion of Krishna consciousness and different groups of society)",
//       },
//     ],
//   },
//   {
//     number: 5,
//     title: "Eternal Truths vs. Everyday Realities",
//     questions: [
//       {
//         text: "According to the chapter, what is the relationship between sruti and smriti?",
//         options: [
//           "They teach completely unrelated subjects",
//           "Smriti explains and elaborates on the teachings of sruti",
//           "Smriti replaces sruti entirely",
//           "Neither is considered spiritual evidence",
//         ],
//         correctAnswer:
//           "Smriti explains and elaborates on the teachings of sruti",
//         explanation:
//           "Srila Prabhupada explains that the Vedic mantras can be concise or difficult to understand, while texts such as the Srimad-Bhagavatam explain their meaning further. (Chapter 5, discussion of sruti and smriti)",
//       },
//       {
//         text: "According to the chapter, what is the recommended process for God-realization in the present age of Kali-yuga?",
//         options: [
//           "Economic development alone",
//           "Philosophical speculation without scripture",
//           "Abandoning all devotional practices",
//           "Chanting the holy name of the Lord",
//         ],
//         correctAnswer: "Chanting the holy name of the Lord",
//         explanation:
//           "The chapter repeatedly cites scriptural instructions recommending chanting Krishna's holy names as the process for spiritual realization in Kali-yuga. (Srimad-Bhagavatam 12.3.51; Brihan-naradiya Purana)",
//       },
//       {
//         text: "Can the original principles of sruti and smriti be changed according to personal preference?",
//         options: [
//           "No. Their authority is not to be changed according to personal whims",
//           "Yes, anyone may replace them with new principles",
//           "Yes, whenever material society changes",
//           "Only if a majority of people agree",
//         ],
//         correctAnswer:
//           "No. Their authority is not to be changed according to personal whims",
//         explanation:
//           "Srila Prabhupada says scriptural principles cannot simply be modified. Their application may differ according to time and circumstance, but it must follow authorized guidance. (Chapter 5, discussion of applying scriptural principles)",
//       },
//       {
//         text: "According to Srila Prabhupada, how should scriptural instructions be applied at different times and circumstances?",
//         options: [
//           "By ignoring previous spiritual authorities",
//           "By following whichever practice is most convenient",
//           "By applying the appropriate authorized process for the time and circumstance",
//           "By inventing entirely new scriptures",
//         ],
//         correctAnswer:
//           "By applying the appropriate authorized process for the time and circumstance",
//         explanation:
//           "He compares this to a doctor prescribing different medicines at different times. The prescription follows the doctor's authority; it is not changed according to personal whims. (Chapter 5, the analogy of the doctor's instructions)",
//       },
//       {
//         text: "According to the chapter, who is an example of an authorized spiritual teacher who applied scriptural principles for the present age?",
//         options: [
//           "Prahlada Maharaja",
//           "Lord Caitanya Mahaprabhu",
//           "Dhruva Maharaja",
//           "Maharaja Parikshit",
//         ],
//         correctAnswer: "Lord Caitanya Mahaprabhu",
//         explanation:
//           "Srila Prabhupada explains that Lord Caitanya followed and taught the authorized instruction to chant the holy name of Krishna in Kali-yuga. (Brihan-naradiya Purana; Chapter 5)",
//       },
//     ],
//   },
// ];

// export async function POST(request: Request){
//     const data = await request.json();
//     console.log("Received data:", data);

//     try{
//         await connectDB();
//         const book = await Book.findOneAndUpdate(
//           {
//             title: "Civilization and Transcendence",
//             author: "Srila Prabhupada",
//           },
//           {
//             $set: {
//               description:
//                 "Civilization and Transcendence is a concise philosophical text that critiques the frantic pace and spiritual emptiness of modern materialistic society through the lens of ancient Vedic wisdom",
//               image:
//                 "https://m.media-amazon.com/images/I/616F2RsT3FL._SL1248_.jpg",
//             },
//           },
//           {
//             upsert: true,
//             new: true,
//             setDefaultsOnInsert: true,
//           },
//         );

//         const chapterIds = [];

//         for (const chapterData of chapters) {
//           const chapter = await Chapter.findOneAndUpdate(
//             {
//               bookId: book._id,
//               number: chapterData.number,
//             },
//             { $set: {
//               title: chapterData.title,
//               questions: chapterData.questions,
//             } },
//             {
//               upsert: true,
//               new: true,
//               setDefaultsOnInsert: true,
//             },
//           );

//           chapterIds.push(chapter._id);
//         }

//         await Book.updateOne(
//           { _id: book._id },
//           { $set: { chapters: chapterIds } },
//         );

//         // This method will replace the old methods and create new instance.

//         // await Book.updateOne(.                 This method will be used to update the book docs while keeping the old chapters intact.
//         //   { _id: book._id },
//         //   { $addToSet: { chapters: { $each: chapterIds } } }
//         // );

        

//         // const chapter = await Chapter.findOneAndUpdate(
//         //   {
//         //     bookId: book._id,
//         //     number: 1,
//         //   },
//         //   {
//         //     $set: {
//         //       title: "Chapter 1: Arjuna's Dilemma",
//         //       questions: [
//         //         {
//         //           text: "According to Śrīla Prabhupāda in Beyond Birth and Death, what is the first step in self-realization?",
//         //           options: [
//         //             "Acquiring extensive material knowledge",
//         //             "Realizing that we are spirit souls, separate from the body",
//         //             "Abstaining from all physical activities",
//         //             "Developing the ability to perceive everything through the senses",
//         //           ],
//         //           correctAnswer:
//         //             "Realizing that we are spirit souls, separate from the body",
//         //           explanation:
//         //             "The first step in self-realization is understanding that our actual identity is the spirit soul, not the temporary material body. Merely repeating this idea is insufficient; we must actually realize it.",
//         //         },
//         //         {
//         //           text: "According to the chapter, what is the significance of consciousness in understanding the presence of the soul?",
//         //           options: [
//         //             "Consciousness is produced whenever material elements are combined.",
//         //             "Consciousness is a temporary result of sensory enjoyment.",
//         //             "Consciousness is a symptom of the soul's presence in the body.",
//         //             "Consciousness is created by the body's physical organs alone.",
//         //           ],
//         //           correctAnswer:
//         //             "Consciousness is a symptom of the soul's presence in the body.",
//         //           explanation:
//         //             "Srīla Prabhupada compares consciousness to heat or smoke as symptoms of fire. Similarly, consciousness indicates the presence of the soul. When consciousness leaves the body, the body is considered dead.",
//         //         },
//         //         {
//         //           text: "According to Bhagavad-gita 2.14, as quoted in this chapter, how should one respond to temporary experiences of happiness and distress, such as heat and cold?",
//         //           options: [
//         //             "Avoid every situation that causes discomfort.",
//         //             "Pursue material pleasure until distress disappears permanently.",
//         //             "Abandon all responsibilities whenever difficulties arise.",
//         //             "Learn to tolerate these temporary experiences without being disturbed.",
//         //           ],
//         //           correctAnswer:
//         //             "Learn to tolerate these temporary experiences without being disturbed.",
//         //           explanation:
//         //             "Krishna explains that heat and cold, happiness and distress, arise through sensory contact and are temporary. One should learn to tolerate them rather than become disturbed by their arrival and disappearance. (Bhagavad-gita 2.14)",
//         //         },
//         //         {
//         //           text: "What does the term gosvami mean, as explained by Srīla Prabhupada in this chapter?",
//         //           options: [
//         //             "A person who has mastered or controlled the senses",
//         //             "A person who has accumulated great material wealth",
//         //             "A person who has acquired extensive academic knowledge",
//         //             "A person who has withdrawn permanently from all activities",
//         //           ],
//         //           correctAnswer:
//         //             "A person who has mastered or controlled the senses",
//         //           explanation:
//         //             'Srīla Prabhupada explains that "go" means "senses" and "svamī" means "controller." Therefore, a gosvāmī is someone who has learned to control the senses rather than be dragged around by their demands.',
//         //         },
//         //         {
//         //           text: "According to the conclusion of Chapter 1, which process is recommended for establishing ourselves on the spiritual platform beyond the three modes of material nature?",
//         //           options: [
//         //             "Increasing material enjoyment and bodily comforts",
//         //             "Pursuing knowledge exclusively for material advancement",
//         //             "Practicing Kṛṣṇa consciousness through bhakti-yoga and chanting the holy names of Krishna",
//         //             "Stopping every form of activity without cultivating devotion",
//         //           ],
//         //           correctAnswer:
//         //             "Practicing Kṛṣṇa consciousness through bhakti-yoga and chanting the holy names of Krishna",
//         //           explanation:
//         //             "Śrīla Prabhupāda concludes that Kṛṣṇa consciousness, particularly the chanting of Krishna's holy names, facilitates the process of transcendence. This method is described as bhakti-yoga or mantra-yoga.",
//         //         },
//         //       ],
//         //     },
//         //   },
//         //   {
//         //     upsert: true,
//         //     new: true,
//         //     setDefaultsOnInsert: true,
//         //   },
//         // );


        

//         return NextResponse.json(
//             { message: "Book and chapter uploaded successfully" },
//             { status: 200 },
//           );


//     }catch(error){
//         console.error("Error uploading book:", error);
//         return NextResponse.json(
//             { message: "Failed to upload book" },
//             { status: 500 },
//           );
//     }

// }