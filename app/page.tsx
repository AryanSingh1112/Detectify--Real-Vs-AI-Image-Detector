"use client";

import Image from "next/image";
import NavBar from "./components/NavBar";
import { datas } from "@/constants";
import ImageCard from "./components/ImageCard";
import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useEffect } from "react";

export default function Home() {
  const { user } = useUser();
  const createuser = useMutation(api.user.createUser);

  const Checkuser = async () => {
    const result = await createuser({
      email: user?.primaryEmailAddress?.emailAddress || "",
      userName: user?.fullName || "",
      imageUrl: user?.imageUrl || "",
    });
    console.log(result);
  };

  useEffect(() => {
    user && Checkuser();
  }, [user]);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <NavBar />
      <section className="main-section">
        <div className="page-heading py-16">
          <h1>Protect Your Identity from Digital Manipulation</h1>
          <h2>Detect deepfakes, edits, and AI-generated visuals with confidence.</h2>
        </div>
      </section>

      {datas.length > 0 && (
        <div className="resumes-section">
          {datas.map((data) => (
            <ImageCard key={data.id} data={data} />
          ))}
        </div>
      )}
    </main>
  );
}
