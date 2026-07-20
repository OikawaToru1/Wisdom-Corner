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
        title: "Perfect Question Perfect Answer",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
      {
        title: "Perfect Question Perfect Answer",
        description: "A begginer friendly book that explains the philosophy of Krishna consciousness in a simple and easy to understand manner.",
        imageUrl: bookImage,
      },
    ];
    return(
       <div className="w-full  ">
        <div className="w-full flex h-[250px]  md:justify-around gap-4 p-4">
            <Banner />
            <StreakBox />
        </div>

        <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4'>
            {books.map((book, index) => (
                <BookCard
                    key={index}
                    title={book.title}
                    description={book.description}
                    imageUrl={book.imageUrl}
                />
            ))}
        </div>
       </div>
    )
}