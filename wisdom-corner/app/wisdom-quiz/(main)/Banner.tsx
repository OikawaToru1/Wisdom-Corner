import Image from "next/image";
import Prabhupada from "../../../public/prabhupada.jpeg";

export default function Banner() {
  return (
    <div className="w-full flex-1 h-52 sm:h-60 md:h-64 rounded-3xl bg-[linear-gradient(90deg,#3A1F11_0%,#4A2815_20%,#5B3219_45%,#6D431D_70%,#7A5428_100%)] overflow-hidden shadow-sm flex justify-between items-center relative">
      
      {/* Content Side */}
      <div className="z-10 p-5 sm:p-6 md:p-8 max-w-[65%] flex flex-col justify-center space-y-3">
        <h2 className="text-white font-serif text-lg sm:text-xl md:text-2xl font-bold leading-snug">
          Deepen your understanding of the teachings of Srila Prabhupada.
        </h2>

        <div className="space-y-1">
          <blockquote className="font-sans font-medium text-xs sm:text-sm text-[#ECE6DD]/80 leading-relaxed italic">
            &ldquo;Books are the basis. Preaching is the essence. Purity is the power. Utility is the principle.&rdquo;
          </blockquote>
          <cite className="block font-sans text-xs font-semibold text-[#F6B73C] not-italic">
            — Srila Prabhupada
          </cite>
        </div>
      </div>

      {/* Image Side with Fade Blend Effect */}
      <div className="relative w-[35%] h-full shrink-0">
        <Image
          src={Prabhupada}
          alt="Srila Prabhupada"
          fill
          sizes="(max-width: 768px) 35vw, 25vw"
          priority
          className="object-cover object-center rounded-r-3xl [mask-image:linear-gradient(to_left,black_50%,transparent_100%)]"
        />
      </div>

    </div>
  );
}