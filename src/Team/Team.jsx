import React from "react";

const teams = {
    CEO: [
        {
            name: "Kajal Prakash Rajvaidya",
            position: "CEO & FOUNDER",
            image: "/team/ceo.png",
        },
    ],
    "Administration Team": [
        {
            name: "Rushabh Prakash Rajvaidya",
            position: "ADMIN & HEAD (EV Automation)",
            image: "/team/adm1.png",
        },
        {
            name: "Manoj Chopade",
            position: "V.P. (Business Development)",
            image: "/team/adm2.png",
        },
        {
            name: "vijay bhattad",
            position: "V. P. OPERATION & RESEARCH",
            image: "/team/adm3.png",
        },
    ],
    "Finance & Securities Team": [
        {
            name: "Rajesh Agrawal",
            position: "V.P. (Finance & Securities)",
            image: "/team/adm4.png",
        },

    ],
    "Training & Development": [
        {
            name: "Divyank Dodiya",
            position: "HEAD (Training & Development)",
            image: "/team/dev.png",
        },

    ],
    "Robotic & Industrial Automation": [
        {
            name: "Pradeep Bhootda",
            position: "System Integrator",
            image: "/team/r_b_t.png",
        },
        {
            name: "Arjun Pramod Devrankar",
            position: "Robotics Automation",
            image: "/team/r_b_t1.png",
        },
    ],
    "Overseas Operations": [
        {
            name: "Levender Ren",
            position: "Team Coordinator (China)",
            image: "/team/ops1.png",
        },
        {
            name: "Chris Jones",
            position: "Operations Manager (Canada)",
            image: "/team/ops2.png",
        },
        {
            name: "Xiao Jing",
            position: "Commercial Research Coordinator (Japan)",
            image: "/team/ops3.png",
        },
        {
            name: "Wolfram Burgard",
            position: "Business Head (USA)",
            image: "/team/ops4.png",
        },
    ],
    "Our Academic Advisors": [
        {
            name: "Dr. Ajay Deshmukh",
            position: "Academic Advisor",
            image: "/team/Adv1.png",
        },
        {
            name: "Dr. Pradip M Jawandhiya",
            position: "Academic Advisor",
            image: "/team/Adv2.png",
        },
        {
            name: "Dr. Dinesh Harkut",
            position: "Academic Advisor",
            image: "/team/Adv3.png",
        },
        {
            name: "Dr. Nilesh Kasat",
            position: "Academic Advisor",
            image: "/team/Adv2.png",
        },
    ],
    "Bengaluru Team": [
        {
            name: "Raghuram Reddy",
            position: "Embedded System Design Engineer",
            image: "/team/Adv7.png",
        },
        {
            name: "Ramesh",
            position: "Embedded System Design Engineer",
            image: "/team/Adv5.png"
        },
         {
            name: "Mallikarjun",
            position: "Embedded System Design Engineer",
            image: "/team/Adv6.png"
        },
    ],
};

export default function TeamPage() {
    return (
        <div className="bg-gray-50 py-12 px-6 lg:px-16">
            {Object.entries(teams).map(([section, members]) => (
                <div key={section} className="mb-16 flex flex-col items-center">
                    <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 border-b-2 border-indigo-500 inline-block px-6">
                        {section}
                    </h2>

                    <div className="flex flex-wrap justify-center gap-10">
                        {members.map((member, idx) => (
                            <div
                                key={idx}
                                className="bg-white shadow-lg rounded-2xl p-8 flex flex-col items-center w-72 hover:shadow-2xl transition-shadow duration-300"
                            >
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-50 h-50 object-cover mb-6 border-4 border-indigo-100"
                                />
                                <h3 className="text-xl font-semibold text-gray-800 text-center">
                                    {member.name}
                                </h3>
                                <p className="text-sm text-gray-500 text-center mt-2">
                                    {member.position}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
