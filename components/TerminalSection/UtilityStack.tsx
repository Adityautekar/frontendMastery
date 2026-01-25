import Image from "next/image";
import msOffice from "@/public/assets/images/msOffice.png";
import markdown from "@/public/assets/images/Markdown.png";
import openAI from "@/public/assets/images/openAi.png";
import java from "@/public/assets/images/java.png";
import python from "@/public/assets/images/python.png";
import git from "@/public/assets/images/git.png";
import github from "@/public/assets/images/GitHub.png";

const UtilityStack = () => {
  return (
    <div>
      {/* Utility TechStack */}
      <div className="p-2 pl-5">
        <h5 className="text-2xl text-white font-bold">
          Tech I use for other utilities
        </h5>
        <div className="flex flex-wrap gap-3 py-5">
          <div className="flex ">
            <Image src={python} alt="Python" height={10} width={25}></Image>
            <span className="text-white pl-2">Python</span>
          </div>
          <div className="flex ">
            <Image src={git} alt="Git" height={10} width={25}></Image>
            <span className="text-white pl-2">Git</span>
          </div>
          <div className="flex ">
            <Image src={github} alt="GitHub" height={10} width={25}></Image>
            <span className="text-white pl-2">Github</span>
          </div>
          <div className="flex ">
            <Image
              src={markdown}
              alt="Markdown"
              height={20}
              width={25}
              style={{ filter: "invert(1)" }}
            ></Image>
            <span className="text-white pl-2">Markdown</span>
          </div>
          <div className="flex ">
            <Image
              src={java}
              alt="Java"
              height={20}
              width={25}
              style={{ filter: "invert(1)" }}
            ></Image>
            <span className="text-white pl-2">Java</span>
          </div>
          <div className="flex ">
            <Image
              src={openAI}
              alt="openAI"
              height={20}
              width={25}
              style={{ filter: "invert(1)" }}
            ></Image>
            <span className="text-white pl-2">OpenAI</span>
          </div>
          <div className="flex ">
            <Image src={msOffice} alt="MsOffice" height={20} width={20}></Image>
            <span className="text-white pl-2">Microsoft Office</span>
          </div>
        </div>
      </div>{" "}
    </div>
  );
};

export default UtilityStack;
