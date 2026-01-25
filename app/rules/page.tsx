
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frontend Mastery",
  description: "Learn and Test",
};


const page = () => {
    return (
        <div >
            <h2 className="text-4xl">Welcome to FrontEnd Mastery,</h2>
        </div>
    );
}

export default page;