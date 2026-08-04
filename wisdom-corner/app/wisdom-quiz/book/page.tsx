import Image from 'next/image';
import bookImg from '../../../public/perfectQuestion.jpg'


export default function Book(){
    return(
        <div>
            <h1>Book Details</h1>
            <div className="flex flex-col items-center justify-center mt-8">
                <Image src={bookImg} alt="Book Image" width={300} height={400} className="rounded-lg shadow-lg" />
                <h2 className="text-2xl font-bold mt-4">Perfect Questions, Perfect Answers</h2>
                <p className="text-gray-600 mt-2 text-center">
                    This book provides a comprehensive understanding of the teachings of Srila Prabhupada, offering insights into the principles of purity, utility, and preaching.
                </p>
                <button className="mt-4 bg-[#F6B73C] text-[#2B211C] px-6 py-3 rounded-md font-semibold hover:bg-[#F6B73C]/80 transition-colors duration-300">
                    Start Quiz
                </button>
            </div>
        </div>
    )
}