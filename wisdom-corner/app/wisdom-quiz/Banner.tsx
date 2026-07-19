import Image from "next/image";
import Prabhupada from '../../public/prabhupada.jpeg'

export default function Banner(){
    return <div className="w-full ">
        <h2>
            Deepen your understanding of the teachings of Srila Prabhupada.
            <span>
                "Book are the basis. Preaching is the essence.
                 Purity is the power. Utility is the principle"
            </span>
        </h2>
        <Image
          src={Prabhupada}
          alt="Prabhupada"
          width={200}
          height={150}
        />
    </div>;
}