import Link from 'next/dist/client/link';
import Image from 'next/image';

interface BookCardProps {
    title: string;
    description: string;
    imageUrl: any;
}

export default function BookCard({ title, description, imageUrl }: BookCardProps) {
    return (
        <div className="w-full   flex  bg-white border border-gray-200 rounded-lg shadow-md  cursor-pointer hover:shadow-xl transition-shadow duration-300 ease-in-out">
            <Image className="rounded-t-lg hover:scale-105 transition-all duration-300 ease-in-out " src={imageUrl} alt={title} width={180} height={200} />
            <div className="p-5">
                <h5 className="mb-2 text-lg font-bold  tracking-tight text-gray-900">{title}</h5>
                {/* <p className="mb-3 text-xs  text-gray-700">{description}</p> */}
                <div className=" flex">
                    <button className="flex-1 bg-[#F6B73C] text-[#2B211C] hover:bg-[#F6B73C]/80 px-4 py-2 rounded-md">
                        <Link href="wisdom-quiz/books">View Details</Link>
                    </button>
                </div>
                {/* Progress bar to show percentages completed */}
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4">
                    <div className="bg-[#F6B73C] h-2.5 rounded-full" style={{ width: '50%' }}></div>
                    </div>
                    <label className="text-xs text-gray-700">Progress: 50%</label>
            </div>
        </div>
    );
}