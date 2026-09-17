"use client";

import Image from 'next/image';
import bookImg from '../../../public/perfectQuestion.jpg'
import bannerOverlay from '../../../public/flower.jpg'
import Header from '../Header';
import icon from '../../favicon.ico'
import Link from 'next/dist/client/link';
import { Bookmark, CircleQuestionMark, Clock, BookmarkOff, BookOpen } from 'lucide-react';
import { useState } from 'react';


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
        "Chapter 10: Conclusion and Final Thoughts",
        "Chapter 10: Conclusion and Final Thoughts",
        "Chapter 10: Conclusion and Final Thoughts",
        "Chapter 10: Conclusion and Final Thoughts",
        "Chapter 10: Conclusion and Final Thoughts",
        "Chapter 10: Conclusion and Final Thoughts",
    ]
}

export default function Book(){
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);

  };
    return (
      <div className="bg-[#FCFAF7] max-h-screen  max-w-[100vw] flex flex-col overflow-scroll scrollbar-none">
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

        <div className=" m-8 bg-[linear-gradient(90deg,#1F1209_0%,#3B2412_20%,#5B3219_45%,#5A3A1C_70%,#5A3A1C_100%)]   md:min-h-100  flex rounded-3xl   gap-4">
          <div className="flex flex-col items-center md:flex-row md:items-start mx-8 my-4 w-full md:h-100  gap-4 p-4 ">
            <Image
              src={bookImg}
              alt="Book Image"
              width={200}
              height={100}
              className="rounded-lg shadow-lg"
            />

            <div className="ml-8  h-full    lg:w-2/4">
              <span className="border rounded-2xl  text-white px-4 py-1 text-sm mb-2  inline-block">
                Beginner Friendly
              </span>
              <h2 className="text-2xl  md:text-3xl lg:text-4xl  font-serif break-all font-semibold  tracking-wide text-white">
                Perfect Questions, <br />
                Perfect Answers
                <span className="text-lg ml-2 text-white block mt-2">
                  - Srila Prabhupada
                </span>
              </h2>

              <p className="text-white mt-4 leading-relaxed font-light text-sm md:text-base lg:text-lg">
                This book provides a comprehensive understanding of the
                teachings of Srila Prabhupada, offering insights into the
                principles of purity, utility, and preaching.
              </p>

              <div className="w-full flex items-center gap-8 mt-4  mx-2 text-white  ">
                <div className="flex gap-4  w-1/2">
                  <div>
                    <span className="text-amber-200 block">
                      {" "}
                      <CircleQuestionMark />
                    </span>
                    10 Questions
                  </div>
                  <div>
                    <span className="text-amber-200 block">
                      {" "}
                      <BookOpen />
                    </span>
                    10 chapters
                  </div>
                  <div>
                    <span className="text-amber-200 block">
                      {" "}
                      <Clock />
                    </span>{" "}
                    2 hours
                  </div>
                </div>

                <div className="flex gap-4  w-1/2 cursor-pointer ">
                  <span
                    className="text-amber-200 block relative"
                    onClick={toggleBookmark}
                    onMouseEnter={() => {
                      setIsHovered(true);
                    }}
                    onMouseLeave={() => {
                      setIsHovered(false);
                    }}
                  >
                    {" "}
                    {isBookmarked ? <BookmarkOff /> : <Bookmark />}
                    {/* {isHovered && (
                      <span className="text-white text-sm absolute z-10 left-full top-0">
                        {isBookmarked ? (
                          <div className=" text-white border w-fit py-2 px-2 rounded-2xl transition-all delay-300 ease-in-out">
                            Remove Bookmark
                          </div>
                        ) : (
                          <div className=" text-white  py-2 px-2 z-10 rounded-2xl transition-all delay-300 ease-in-out">
                            Bookmark
                          </div>
                        )}
                      </span>
                    )} */}
                  </span>
                </div>
              </div>

              <div className=" flex gap-4 mt-4  mx-2  bottom-0">
                <button className="bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
                  <Link href="/wisdom-quiz/quiz">Start Quiz</Link>
                </button>
                <button className="  border border-[#F6B73C] text-white px-4 py-2 rounded-md">
                  Bookmark
                </button>
              </div>
            </div>
          </div>
          <Image
            src={bannerOverlay}
            alt="Banner Overlay"
            width={200}
            height={100}
            className="rounded-lg shadow-lg"
          />
        </div>

        <div className="w-full flex gap-4 mt-8 px-8">
          <div className="w-2/4 p-4  h-full border border-amber-100 shadow-2xs rounded-lg">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen />
              <h1 className="text-xl font-bold">About the Book</h1>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              A profound compilation of questions and answers that delve into
              the essence of Srila Prabhupada's teachings. This book serves as a
              guide for those seeking to deepen their understanding of the
              principles of purity, utility, and preaching, offering insights
              that are both practical and spiritually enriching.
            </p>
          </div>

          <div className="w-1/3 p-4  h-full border border-amber-100 shadow-2xs rounded-lg">
            <h2 className="text-xl font-bold mb-4">Progress</h2>
            <p className="text-gray-700 text-sm leading-relaxed">
              Track your reading progress and see how much you've covered!
            </p>
          </div>
        </div>

        <div className="mt-8 p-4  rounded-lg shadow-2xs mx-8">
          <div className="w-2/3 border border-amber-100 shadow-2xs rounded-lg p-4">
            <h2 className="text-2xl font-semibold mb-4">Chapters</h2>
            <ul className="list-disc list-inside ">
              {Book1.chapters.map((chapter, index) => (
                <li key={index} className="mb-2  flex justify-between ">
                  {chapter}
                  <button className="ml-2 border border-gray-500 text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
                    <Link href="/wisdom-quiz/quiz"> Start Quiz</Link>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
}