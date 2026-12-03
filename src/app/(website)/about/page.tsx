import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/sections/PageHeader";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About AIMAS - Association of Indian Manufacturers and Services",
  description:
    "Learn about AIMAS&apos;s mission, vision, history, and leadership. Discover how we empower MSMEs across India through advocacy and support services.",
};

const leadership = [
  {
    name: "Kulmani Gupta",
    position: "President",
    image: "/images/leadership/kulmani-gupta.webp",
    bio: "Mr Kulmani Gupta serves as the President of the Association of Indian Manufacturers and Services (AIMAS), bringing 27 years of industry experience and technological expertise to the organization.\n\nA distinguished technopreneur, Mr Gupta is a thoughtful brand strategist with 20 years of experience in implementing new technologies, building comprehensive solutions, and providing exceptional client services.\n\nKnown for his unprecedented networking skills, ambitious drive, and outstanding client servicing abilities, Mr Gupta founded Skynetiks Technologies (P) Ltd from the ground up and has successfully transformed it from a startup into one of India's established solution implementing companies.\n\nHis expertise spans across digital transformation, technology consulting, and business process optimization.\n\nAs President of AIMAS, Mr Gupta plays a crucial role in driving technological innovation within the manufacturing sector, helping MSMEs adopt modern technologies, and creating digital transformation strategies that enhance competitiveness. His deep understanding of both technology and business processes enables him to bridge the gap between traditional manufacturing and modern digital solutions, making him an essential leader in AIMAS's mission to modernize Indian manufacturing.",
    // company: "Skynetiks Technologies (P) Ltd",
    // companyWebsite: "https://skynetiks.com",
    linkedin: "https://linkedin.com/in/kulmanigupta",
    personalWebsite: "https://kulmanigupta.com",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <PageHeader
        title="About AIMAS"
        subtitle="Empowering Indian manufacturers"
      />

      <section>
        <div className="max-w-7xl mx-auto mt-10 px-4 sm:px-6 lg:px-8">
          The Association of Indian Manufacturers and Services (AIMAS) is a dynamic
          organization dedicated to fostering, promoting, and coordinating
          cooperative efforts and initiatives for the growth, advancement and
          development of Micro, Small, and Medium Enterprises (MSMEs) in India.
          AIMAS’s core mission is to harness the collective creative genius of
          MSMEs operating at the district, state, and national levels. AIMAS’s
          Core objective is to uplift the MSMEs operating at the District,
          State, and National levels by leveraging the capabilities and
          expertise of governmental and non-governmental agencies engaged in the
          development of MSMEs.
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section id="mission" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Mission */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                The mission of the Association of Indian Manufacturers and Services (AIMAS) is
                to empower and represent the interests of Indian manufacturers,
                fostering a vibrant and globally competitive manufacturing
                ecosystem. AIMAS is committed to driving innovation, promoting
                sustainable practices that facilitate the growth and prosperity
                of the Indian manufacturing sector.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mt-1">
                    <svg
                      className="w-4 h-4 text-primary-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-700">
                    Advocate for MSME-friendly policies at national and state
                    levels
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mt-1">
                    <svg
                      className="w-4 h-4 text-primary-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-700">
                    Provide training and skill development programs
                  </p>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mt-1">
                    <svg
                      className="w-4 h-4 text-primary-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-gray-700">
                    Facilitate networking and business opportunities
                  </p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Vision
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                The Association of Indian Manufacturers and Services (AIMAS) envisions
                establishing India as a premier global manufacturing powerhouse
                renowned for its innovation, technological excellence,
                high-quality products, and commitment to ethical and sustainable
                business practices. <br></br>AIMAS aims to foster a thriving
                ecosystem where Indian enterprises especially MSMEs become the
                backbone of industrial growth, significantly contributing to
                national progress. We are committed to playing a pivotal role in
                positioning Indian MSMEs as a key engine of economic development
                and propelling India toward becoming a 5 trillion-dollar economy
                in the near future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History & Milestones */}
      {/* <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three decades of dedicated service to Indian manufacturers, marked
              by significant milestones and continuous growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, index) => (
              <Card
                key={index}
                className="text-center h-full transition-all duration-200 hover:shadow-lg"
              >
                <CardHeader>
                  <CardTitle className="text-lg">{milestone.title}</CardTitle>
                  <CardDescription>{milestone.year}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{milestone.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section> */}

      {/* Values Section */}
      <section id="values" className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              The principles that guide everything we do at AIMAS.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Integrity</h3>
              <p className="text-primary-100">
                Maintaining the highest standards of ethical conduct and
                transparency.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Collaboration</h3>
              <p className="text-primary-100">
                Working together with stakeholders to achieve common goals.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-primary-100">
                Embracing new ideas and technologies to drive progress.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Excellence</h3>
              <p className="text-primary-100">
                Striving for the highest quality in all our services and
                initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Leadership
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated leaders who guide AIMAS&apos;s mission and drive
              our organization forward.
            </p>
          </div>

          <div className="max-w-7xl mx-auto space-y-8">
            {leadership.map((leader, index) => (
              <Card
                key={index}
                className="transition-all duration-200 hover:shadow-lg"
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:space-x-6">
                    <div className="flex-shrink-0 mb-4 md:mb-0">
                      <div className="w-28 h-28 rounded-full mx-auto md:mx-0 overflow-hidden relative">
                        <Image
                          src={leader.image}
                          alt={`${leader.name} - ${leader.position}`}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <CardTitle className="text-xl mb-2">
                        {leader.name}
                      </CardTitle>
                      <CardDescription className="text-lg font-medium mb-1">
                        {leader.position}
                      </CardDescription>
                      {/* {leader.company && (
                        <CardDescription className="text-primary-600 font-medium">
                          {leader.company}
                        </CardDescription>
                      )} */}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-gray-700 leading-relaxed mb-6 space-y-4">
                    {leader.bio.split("\n").map((paragraph, index) => (
                      <p key={index} className="text-gray-700 leading-relaxed">
                        {paragraph.trim()}
                      </p>
                    ))}
                  </div>

                  {/* Social Links */}
                  <div className="flex justify-center md:justify-start space-x-4">
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
                        title="LinkedIn Profile"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                        <span className="text-sm">LinkedIn</span>
                      </a>
                    )}
                    {/* {leader.companyWebsite && (
                      <a
                        href={leader.companyWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors"
                        title="Company Website"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                          />
                        </svg>
                        <span className="text-sm">Company Website</span>
                      </a>
                    )} */}
                    {leader.personalWebsite && (
                      <a
                        href={leader.personalWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
                        title="Personal Website"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        <span className="text-sm">Personal Website</span>
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
