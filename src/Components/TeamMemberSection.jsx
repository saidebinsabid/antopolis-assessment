import React from "react";
import bgBanner from "/Bg.png";

const teamMembers = [
  {
    name: "Mark Henry",
    role: "Owner",
    image: "/team.jpg",
  },
  {
    name: "Lucky Helen",
    role: "Chef",
    image: "/team.jpg",
  },
  {
    name: "Moon Henry",
    role: "Founder",
    image: "/team.jpg",
  },
  {
    name: "Tom Monrow",
    role: "Specialist",
    image: "/team.jpg",
  },
];
const TeamMemberSection = () => {
  return (
    <section className="relative pb-32">
      <div
        style={{
          backgroundImage: `url(${bgBanner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          width: "100%",
          height: "65vh",
        }}
      >
        <div className="text-center pt-26 md:pt-56 lg:pt-16 px-4">
          <h1 className="text-4xl font-semibold text-white">Team Member</h1>
          <p className="text-white mt-2">
            Here at our RESTAURANT, it's the people behind the scenes who make
            everything truly special. <br /> From crafting delicious meals to
            delivering top-notch service and creating a warm, welcoming
            atmosphere — <br /> our dedicated team is the heart of it all.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full px-4 pb-8 transform translate-y-35">
          <div className="w-11/12 mx-auto hidden lg:grid md:grid-cols-3 lg:grid-cols-4 gap-4 py-12">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="bg-white shadow-md rounded-lg overflow-hidden text-center"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">{member.name}</h3>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamMemberSection;
