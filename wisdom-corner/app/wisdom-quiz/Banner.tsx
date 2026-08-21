import Image from "next/image";
import Prabhupada from '../../public/prabhupada.jpeg'

export default function Banner(){
    return (
      <div className=" h-52 md:h-70 flex rounded-3xl bg-[linear-gradient(90deg,#3A1F11_0%,#4A2815_20%,#5B3219_45%,#6D431D_70%,#7A5428_100%)]  gap-4">
        <h2 className="text-[#FFFFFF] font-serif sm:text-lg  md:text-xl text-wrap overflow-clip  font-bold p-4 leading-relaxed flex flex-col justify-center gap-2">
          Deepen your understanding of the teachings of Srila Prabhupada.
          <span className="block font-sans font-semibold text-[0.45rem] sm:text-[0.5rem] md:text-[0.7rem] text-gray-400/50 text-wrap leading-tight">
            Book are the basis. Preaching is the essence. Purity is the power.
            Utility is the principle
          </span>
          <span className="block font-sans font-semibold text-[0.45rem] sm:text-[0.5rem] md:text-[0.7rem] text-gray-400/50  text-wrap  leading-tight">
            - Srila Prabhupada
          </span>
        </h2>
        <Image
          src={Prabhupada}
          alt="Prabhupada"
          width={300}
          height={150}
          className="rounded-lg ml-auto mask-l-from-45% mask-l-to-100% "
        />
      </div>
    );
}