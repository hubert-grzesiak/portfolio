import React from "react";
import "@styles/resume.css";
import Image from "next/image";
import Post from "@components/resume/post/Post";
import Divider from "@components/shared/Divider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubert Grzesiak - Resume & Experience",
  description:
    "Explore Hubert Grzesiak's resume, frontend development experience, technical skills in React, Next.js, and TypeScript, and education history.",
  alternates: {
    canonical: "/resume",
  },
};

const Resume = () => {
  return (
    <main className="kontener mx-auto text-sm lg:text-base">
      <div className="links">
        <div className="left-links">
          <div className="relative h-[60px] w-[60px] lg:h-[72px] lg:w-[72px]">
            <Image
              src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1690395297/assets/facebook-icon_h5ycdi.png"
              width={60}
              height={60}
              alt="facebook"
            />
          </div>
          <div className="loupe-job">
            <div className="relative h-[24px] w-[24px] lg:h-[30px] lg:w-[30px]">
              <Image
                width={24}
                height={24}
                src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1690395297/assets/loupe_jwz11k.png"
                alt="loupe"
              />
            </div>
            <span className="job-title">Web Dev</span>
          </div>
        </div>

        <div className="right-links gap-2 lg:w-full lg:gap-10">
          <div className="img-with-name">
            <div className="relative h-[50px] w-[50px] rounded-full">
              <Image
                src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1723471058/portfolio/3D402557-DD54-4F55-87A2-4194940B68FC_1_201_a_fz9tge.jpg"
                width={50}
                height={50}
                alt="picture"
                className="shrink-0 rounded-full object-cover"
              />
            </div>
            <span className="name hidden min-[500px]:block">Hubert</span>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={"https://www.linkedin.com/in/hubertgrzesiakjs/"}
              className="relative h-[30px] w-[30px] lg:h-[38px] lg:w-[38px]"
            >
              <Image
                src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1690395297/assets/linkedin-icon_an5fd5.png"
                width={30}
                height={30}
                alt="linkedin"
              ></Image>
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={"https://github.com/hubert-grzesiak"}
              className="relative h-[30px] w-[30px] lg:h-[38px] lg:w-[38px]"
            >
              <Image
                src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1690395297/assets/github-icon_ym79e7.png"
                width={30}
                height={30}
                alt="github"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="content flex flex-col-reverse justify-between lg:flex-row lg:gap-4">
        <div className="whole-left-content-container">
          <div className="left-content">
            <div className="left-content-main-text">Programming Languages</div>
            <div className="languages">
              <p>JavaScript / TypeScript</p>
              <p>Java</p>
              <p>HTML / CSS / SQL</p>
            </div>
            <Divider className={"my-[25px]"} />
            <div className="left-content-main-text">Technologies</div>
            <div className="languages">
              <p>React</p>
              <p>Next.js</p>
              <p>Tailwind CSS</p>
              <p>Storybook</p>
              <p>MongoDB</p>
              <p>Microsoft SQL Server</p>
            </div>
          </div>
          <div className="left-content">
            <div className="left-content-main-text">Soft Skills</div>
            <div className="languages">
              <p>Humility</p>
              <p>Teamwork</p>
            </div>
          </div>
        </div>
        <div className="right-content">
          <div className="personal-data">
            <div className="mb-3 flex items-center gap-3">
              <div className="relative h-[70px] w-[70px] shrink-0 rounded-full">
                <Image
                  src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1723471058/portfolio/3D402557-DD54-4F55-87A2-4194940B68FC_1_201_a_fz9tge.jpg"
                  width={70}
                  height={70}
                  alt="picture"
                  className="shrink-0 rounded-full object-cover"
                />
              </div>
              <div className="full-name text-lg lg:text-[24px]">
                Hubert Grzesiak
              </div>
            </div>
            <Divider />
            <div className="contact text-sm lg:text-base">
              <a href="mailto: hubertgrzesiak.dev@gmail.com" className="email">
                <Image
                  src="https://res.cloudinary.com/dev6yhoh3/image/upload/v1690401584/email_1_xycgv6.png"
                  alt="email"
                  width={30}
                  height={30}
                  className="h-[30px] w-[30px] lg:h-[39px] lg:w-[38px]"
                />
                <p>hubertgrzesiak.dev@gmail.com</p>
              </a>
            </div>
          </div>
          <Post
            company="Helpfind"
            jobTitle="Junior Frontend Developer"
            date="2024 - now"
            description="I am responsible for creating websites and web applications. I work with technologies such as React.js, Next.js, and Tailwind CSS. I am also responsible for creating the company's website and implementing new functionalities."
            image="https://res.cloudinary.com/dev6yhoh3/image/upload/v1723475223/portfolio/helpfind-logo_trnuzu.jpg"
            imageClassName="rounded-full"
          />
          <Post
            company="Helpfind"
            jobTitle="Intern Frontend Developer"
            date="2023 - 2024"
            description="I was responsible for creating websites and web applications. I worked with technologies such as React.js, Next.js, and Tailwind CSS. I was also responsible for creating the company's website and implementing new functionalities."
            image="https://res.cloudinary.com/dev6yhoh3/image/upload/v1723475223/portfolio/helpfind-logo_trnuzu.jpg"
            imageClassName="rounded-full"
          />
          <div className="education">
            <p className="education-title">Education</p>
            <div className="education-data">
              <p>University Degree in Computer Science</p>
              <p>Faculty of Computer Science & Engineering</p>
              <p>2021 - 2025</p>
            </div>
          </div>
          <div className="education">
            <p className="education-title">Hobby</p>
            <div className="education-data">
              <p>
                I am interested in creating websites with the latest
                technologies such as Next.js. I spend my free time learning new
                things to always be up to date. Apart from programming, I love
                calisthenics and cooking.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
export default Resume;
