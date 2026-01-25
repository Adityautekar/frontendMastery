import Image from "next/image";
import javascript from "@/public/assets/images/javascript.png";
import nodejs from "@/public/assets/images/Node.js.png";
import express from "@/public/assets/images/Express.png";
import mongo from "@/public/assets/images/mongodb.png";
import sql from "@/public/assets/images/sql.png";
import docker from "@/public/assets/images/Docker.png";
import aws from "@/public/assets/images/aws-icon.png";

const BackendStack = () => {
  return (
    <div>
      {/* Backend TechStack */}
      <div className="p-2 pl-5">
        <h5 className="text-2xl text-white font-bold">
          Tech I use for Backend Development
        </h5>
        <div className="flex flex-wrap gap-3 py-5">
          <div className="flex ">
            <Image
              src={javascript}
              alt="Javascript"
              height={10}
              width={25}
            ></Image>
            <span className="text-white pl-2">Javascript</span>
          </div>
          <div className="flex ">
            <Image src={nodejs} alt="Nodejs" height={20} width={25}></Image>
            <span className="text-white pl-2">NodeJs</span>
          </div>
          <div className="flex ">
            <Image
              src={express}
              alt="ExpressJs"
              height={20}
              width={25}
              style={{ filter: "invert(1)" }}
            ></Image>
            <span className="text-white pl-2">ExpressJs</span>
          </div>
          <div className="flex ">
            <Image src={mongo} alt="MongoDB" height={20} width={10}></Image>
            <span className="text-white pl-2">MongoDB</span>
          </div>
          <div className="flex ">
            <Image src={sql} alt="MongoDB" height={20} width={25}></Image>
            <span className="text-white pl-2">SQL</span>
          </div>
          <div className="flex ">
            <Image src={docker} alt="Docker" height={20} width={25}></Image>
            <span className="text-white pl-2">Docker</span>
          </div>
          <div className="flex ">
            <Image src={aws} alt="aws" height={20} width={25}></Image>
            <span className="text-white pl-2">AWS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackendStack;
