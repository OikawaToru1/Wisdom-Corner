import BookCard from "@/app/wisdom-quiz/(main)/BookCard";
import bookImage from "../../public/book.png";

interface BooksSectionProps{


}


export default function BooksSection({}:BooksSectionProps){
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
    ];
    return(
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
    )
}