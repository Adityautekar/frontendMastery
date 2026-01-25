import Image from "next/image";
import javascript from "@/public/assets/images/javascript.png";
import html from "@/public/assets/images/html.png";
import css from "@/public/assets/images/css.png";
import tailwind from "@/public/assets/images/tailwind.png";
import bootstrap from "@/public/assets/images/bootstrap.png";
import react from "@/public/assets/images/react.png";
import nextjs from "@/public/assets/images/Next.js.png";
import typescript from "@/public/assets/images/TypeScript.png";
import figma from "@/public/assets/images/figma.png";
import Canva from "@/public/assets/images/Canva.png";

const FrontendStack = () => {
  return (
    <div>
      {/* Frontend TechStack */}
      <div className="p-2 pl-5">
        <h5 className="text-2xl text-white font-bold">
          Tech I use for frontend development
        </h5>
        <div className="flex flex-wrap gap-3 py-5">
          <div className="flex ">
            <Image src={html} alt="HTML" height={20} width={25}></Image>
            <span className="text-white pl-2">HTML</span>
          </div>
          <div className="flex">
            <Image src={css} alt="CSS" height={20} width={25}></Image>
            <span className="text-white pl-2">CSS</span>
          </div>
          <div className="flex">
            <Image src={javascript} alt="Js" height={20} width={25}></Image>
            <span className="text-white pl-2">Javascript</span>
          </div>
          <div className="flex">
            <Image src={bootstrap} alt="Js" height={20} width={30}></Image>
            <span className="text-white pl-2">Bootstrap</span>
          </div>
          <div className="flex">
            <Image src={tailwind} alt="Js" height={20} width={30}></Image>
            <span className="text-white pl-2">Tailwind</span>
          </div>
          <div className="flex">
            <Image src={react} alt="Js" height={20} width={30}></Image>
            <span className="text-white pl-2">React</span>
          </div>
          <div className="flex">
            <Image
              src={nextjs}
              alt="Js"
              height={20}
              width={30}
              style={{ filter: "invert(1)" }}
            ></Image>
            <span className="text-white pl-2">NextJs</span>
          </div>
          <div className="flex">
            <Image src={typescript} alt="Js" height={20} width={30}></Image>
            <span className="text-white pl-2">Typescript</span>
          </div>
        </div>
      </div>
      <div className="p-2 pl-5">
        <h5 className="text-2xl text-white font-bold">Design tools I use</h5>
        <div className="flex flex-wrap gap-3 py-5">
          <div className="flex ">
            <Image src={figma} alt="Figma" height={20} width={25}></Image>
            <span className="text-white pl-2">Figma</span>
          </div>
          <div className="flex ">
            <Image src={Canva} alt="Canva" height={20} width={25}></Image>
            <span className="text-white pl-2">Canva</span>
          </div>
        </div>
      </div>{" "}
    </div>
  );
};

export default FrontendStack;
