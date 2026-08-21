import Banner from "./Banner";
import StreakBox from "./StreakBox";
import BookCard from "./BookCard";
import bookImage from '../../public/perfectQuestion.jpg'

export default function Body(){

    const books = [
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer ",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
  
      
    ];
    return (
      <div className="w-full h-screen overflow-y-scroll scrollbar-none">
        <div className="w-full flex h-55  md:h-75 mb-2 md:justify-around gap-4 p-4">
          <Banner />
          <StreakBox />
        </div>

        <div className="max-w-8xl flex flex-col  gap-4 p-4 ">
          <h2 className="text-xl font-bold ">Current Books</h2>
          <div className="flex max-w-7xl  gap-4 overflow-x-scroll scrollbar-none">
            {books.map((book, index) => (
              <div className="shrink-0 w-85" key={index}>
                <BookCard
                  key={index}
                  title={book.title}
                  description={book.description}
                  imageUrl={book.imageUrl}
                />
              </div>
            ))}
          </div>
          <div className="p-4 ml-auto flex gap-4">
            <div>Prev</div>
            <div>Next</div>
          </div>
        </div>

        <div className="max-w-8xl  flex flex-col  gap-4 p-4  ">
          <h2 className="text-xl font-bold ">Browse by category</h2>

          <div>
            <ul className="flex items-center gap-4">
              <li className=" px-4 py-1 border rounded-md bg-amber-950 text-white text-md">
                All
              </li>
              <li className=" px-4 py-1 border rounded-md">Beginner</li>
              <li className=" px-4 py-1 border rounded-md">Intermediate</li>
              <li className=" px-4 py-1 border rounded-md">Advanced</li>
            </ul>
          </div>

          <div className="flex flex-nowrap gap-4 overflow-scroll scrollbar-none max-w-7xlp-2">
            {books.map((book, index) => (
              <div className="shrink-0 w-85" key={index}>
                <BookCard
                  key={index}
                  title={book.title}
                  description={book.description}
                  imageUrl={book.imageUrl}
                />
              </div>
            ))}
          </div>
          <div className="p-4 ml-auto flex gap-4">
            <div>Prev</div>
            <div>Next</div>
          </div>
        </div>
        <footer className="bg-[#FCFAF7] border-t  text-center text-xs p-2">
          &copy; 2023 Wisdom Corner. All rights reserved.
        </footer>
      </div>
    );
}