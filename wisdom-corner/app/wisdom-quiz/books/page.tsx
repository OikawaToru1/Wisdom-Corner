import Image from 'next/image';
import bookImg from '../../../public/perfectQuestion.jpg'
import Header from '../Header';
import icon from '../../favicon.ico'
import Link from 'next/dist/client/link';

interface BookProps {
    title: string;
    description: string;
    imageUrl: any;
    chapters : string[];
}

export const Book1 : BookProps = {
    title : "Perfect Questions, Perfect Answers",
    description : "This book provides a comprehensive understanding of the teachings of Srila Prabhupada, offering insights into the principles of purity, utility, and preaching.",
    imageUrl : bookImg,
    chapters : [
        "Chapter 1: Introduction to the Philosophy of Krishna Consciousness",
        "Chapter 2: The Importance of Purity in Life",
        "Chapter 3: Understanding the Concept of Utility",
        "Chapter 4: The Role of Preaching in Spiritual Growth",
        "Chapter 5: The Significance of Devotional Service",
        "Chapter 6: The Path to Self-Realization",
        "Chapter 7: Overcoming Material Desires",
        "Chapter 8: The Power of Chanting the Holy Names",
        "Chapter 9: The Importance of Association with Devotees",
        "Chapter 10: Conclusion and Final Thoughts"
    ]
}

export default function Book(){
    return (
      <div>
        <div className="flex justify-between text-center">
          <Link href="/wisdom-quiz" className="flex items-center gap-2">
            <h1 className="text-xl flex gap-2 cursor-pointer items-center font-bold w-70  text-[#2B211C] py-2 px-4 rounded-md">
              <Image
                src={icon}
                alt="Icon"
                width={30}
                height={30}
                className="mr-2"
              />
              Wisdom Quiz
            </h1>
          </Link>
          <Header />
        </div>

        <div className="mt-8  w-screen h-1/2 bg-blue-800 ">
          <div className="flex flex-col items-center md:flex-row md:items-start  justify-center gap-4 p-4">
            <Image
              src={bookImg}
              alt="Book Image"
              width={240}
              height={100}
              className="rounded-lg shadow-lg"
            />

            <div className="ml-8 bg-amber-700  lg:w-2/4">
              <span className="border rounded-2xl  text-[#2B211C] px-4 py-1 text-sm mb-2  inline-block">
                Beginner Friendly
              </span>
              <h2 className="text-3xl font-semibold  tracking-wide text-gray-900">
                Perfect Questions, Perfect Answers
                <span className="text-lg ml-2 text-gray-600 block mt-2">
                  - Srila Prabhupada
                </span>
              </h2>

              <p className="text-gray-700 mt-4">
                This book provides a comprehensive understanding of the
                teachings of Srila Prabhupada, offering insights into the
                principles of purity, utility, and preaching.
              </p>

              <div className=" flex gap-4  mx-2 bg-blue-50 bottom-0">
                <button className="bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
                  <Link href="/wisdom-quiz/quiz">Start Quiz</Link>
                </button>
                <button className=" text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
                  Bookmark
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-8 p-4">
          <h2 className="text-2xl font-semibold mb-4">Chapters</h2>
          <ul className="list-disc list-inside">
            {Book1.chapters.map((chapter, index) => (
              <li key={index} className="mb-2 w-1/2 flex justify-between">
                {chapter}
                <span>Start Quiz</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    );
}