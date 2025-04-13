/* eslint-disable @next/next/no-img-element */
import EventCard from "@/components/EventCard";
import TeamCard from "@/components/TeamCard";
import { db } from "@/lib/firebaseConfig";
import {
  collection,
  DocumentData,
  getDocs,
  query,
  QuerySnapshot,
  where,
} from "firebase/firestore";
import React from "react";

interface TeamData {
  name: string;
  photo: string;
  position: string;
  year: string;
}

export default async function TeamsPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const q = query(collection(db, "team"), where("year", "==", slug));
  const querySnapshot: QuerySnapshot<DocumentData> = await getDocs(q);
  const fetchedTeamData: TeamData[] = [];
  querySnapshot.forEach((doc) => {
    fetchedTeamData.push(doc.data() as TeamData);
  });

  return (
    <div className="team-gradient pt-20">
      {/* Hero Section */}
      <p className="text-4xl text-center font-poppins font-semibold mx-96 my-10">
        Meet the team that makes everything happen.
      </p>
      <p className="text-lg text-center font-poppins font-light mb-10">
        Vulputate molestie molestie amet leo blandit accumsan. Sapien sed amet
        tellus purus sit odio eget.{" "}
      </p>
      {/* Event Cards Grid */}
      <div className="w-full px-6 sm:px-16 lg:px-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-14 justify-items-center py-10">
        {fetchedTeamData.map((member, index) => (
          <TeamCard
            key={index}
            name={member.name}
            position={member.position}
            url={member.photo}
          />
        ))}
      </div>
    </div>
  );
}
