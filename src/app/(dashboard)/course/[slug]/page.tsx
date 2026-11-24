import PageNotFound from "@/app/not-found";
import { ECourseStatus } from "@/app/types/enums";
import LessonItem from "@/components/lesson/LessonItem";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui";
import { courseLevelTitle } from "@/constants";
import { ILesson } from "@/database/lesson.model";
import { getCourseBySlug } from "@/lib/actions/course.action";
import { getUserInfo } from "@/lib/actions/user.action";
import { auth } from "@clerk/nextjs/server";
import Image from "next/image";
import React from "react";
import AlreadyEnroll from "./AlreadyEnroll";
import CourseWidget from "./CourseWidget";

const page = async ({ params }: { params: { slug: string } }) => {
  const data = await getCourseBySlug({
    slug: params.slug,
  });
  if (!data) return null;
  if (data.status !== ECourseStatus.APPROVED) return <PageNotFound />;
  const lectures = data.lectures || [];
  const { userId } = auth();
  const findUser = await getUserInfo({ userId: userId || "" });
  const userCourses = findUser?.courses.map((c) => c.toString());
  const videoId = data.intro_url?.split("v=")[1];
  return (
    <div className="grid lg:grid-cols-[2fr,1fr] gap-10 min-h-screen">
      <div>
        <div>
          <div className=" relative aspect-video mb-5">
            {data.intro_url ? (
              <>
                <iframe
                  width="1053"
                  height="592"
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title="Hoa - Chung Thanh Duy | Kiều Thơ Cover - Lạc Trong Mơ, Tôi Cất Bước Đi Giữa Khu Rừng..."
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full object-fill rounded-lg"
                ></iframe>
              </>
            ) : (
              <Image
                src={data.image}
                alt=""
                fill
                className="w-full h-full object-cover rounded-lg"
              />
            )}
          </div>
        </div>
        <h1 className="font-bold text-3xl mb-5">{data.title}</h1>
        <BoxSection title="Mô tả">
          <div className="leading-normal">{data.desc}</div>
        </BoxSection>
        <BoxSection title="Thông tin">
          <div className="grid grid-cols-4 gap-5 mb-10">
            <BoxInfo title="Bài học">100</BoxInfo>
            <BoxInfo title="Lượt xem">{data.views.toLocaleString()}</BoxInfo>
            <BoxInfo title="Trình độ">{courseLevelTitle[data.level]}</BoxInfo>
            <BoxInfo title="Thời lượng">100</BoxInfo>
          </div>
        </BoxSection>
        <BoxSection title="Bài học">
          <div className="leading-normal mb-10">
            {lectures.map((lecture: any) => (
              <Accordion collapsible type="single" key={lecture._id}>
                <AccordionItem value={lecture._id.toString()}>
                  <AccordionTrigger className="mt-5">
                    <div className="flex gap-3 items-center w-full justify-between pr-5">
                      <div className="line-clamp-1">{lecture.title}</div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className=" !bg-transparent border-none p-0">
                    <div className="flex flex-col gap-5 mt-5">
                      {lecture.lessons.map((lesson: ILesson) => (
                        <LessonItem
                          key={lesson._id}
                          lesson={
                            lesson ? JSON.parse(JSON.stringify(lesson)) : {}
                          }
                        ></LessonItem>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </BoxSection>
        <BoxSection title="Yêu cầu">
          <div className="leading-normal mb-10">
            {data.info.requirements.map((r, index) => (
              <div className="flex items-center gap-2" key={index}>
                <span className="flex items-center justify-center flex-shrink-0 size-5 text-white bg-primary p-1 rounded">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </span>
                <span>{r}</span>
              </div>
            ))}
          </div>
        </BoxSection>
        <BoxSection title="Lợi ích">
          <div className="leading-normal mb-10">
            {data.info.benefits.map((b, index) => (
              <div className="flex items-center gap-2" key={index}>
                <span className="flex items-center justify-center flex-shrink-0 size-5 text-white bg-primary p-1 rounded">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-6 h-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </BoxSection>
        <BoxSection title="Mô tả">
          <div className="leading-normal mb-10">
            {data.info.benefits.map((b, index) => (
              <div key={index}>{b}</div>
            ))}
          </div>
        </BoxSection>
        <BoxSection title="Q&A">
          <div className="leading-normal mb-10">
            {data.info.qa.map((qa, index) => (
              <Accordion collapsible type="single" key={index}>
                <AccordionItem value={qa.question}>
                  <AccordionTrigger>{qa.question}</AccordionTrigger>
                  <AccordionContent>{qa.answer}</AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
        </BoxSection>
      </div>
      <div>
        {userCourses?.includes(data._id.toString()) ? (
          <AlreadyEnroll></AlreadyEnroll>
        ) : (
          <CourseWidget
            data={data ? JSON.parse(JSON.stringify(data)) : null}
            findUser={findUser ? JSON.parse(JSON.stringify(findUser)) : null}
          ></CourseWidget>
        )}
      </div>
    </div>
  );
};
function BoxInfo({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="dark:bg-grayDarker bg-white rounded-lg p-5">
        <h4 className="text-sm text-slate-400 font-normal">{title}</h4>
        <h3 className="font-bold">{children}</h3>
      </div>
    </>
  );
}
function BoxSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <h2 className="font-bold text-xl mb-5">{title}</h2>
      <div className="leading-normal mb-10">{children}</div>
    </>
  );
}
export default page;
