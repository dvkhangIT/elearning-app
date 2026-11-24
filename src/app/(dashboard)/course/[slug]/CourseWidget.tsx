import { IconPlay, IconStudy, IconUsers } from "@/components/icons";
import ButtonEnroll from "./ButtonEnroll";

const CourseWidget = ({ data, findUser }: { data: any; findUser: any }) => {
  return (
    <div className="bg-white rounded-lg p-5 dark:bg-grayDarker">
      <div className="flex items-center gap-2 mb-3">
        <strong className="text-primary font-bold text-lg">
          {data.price.toLocaleString("vi-VN")}
        </strong>
        <span className="text-slate-400 line-through text-sm">
          {data.sale_price.toLocaleString("vi-VN")}
        </span>
        <span className="inline-block ml-auto px-3 py-1 rounded-lg bg-primary text-primary bg-opacity-10 font-semibold text-sm">
          {Math.floor((data.price / data.sale_price) * 100)}%
        </span>
      </div>
      <h3 className="font-bold mb-2 text-sm">Khóa học bao gồm:</h3>
      <ul className="mb-5 flex flex-col gap-3 text-sm text-slate-500">
        <li className="flex items-center gap-2">
          <IconPlay className="size-4" />
          <span>30h học</span>
        </li>
        <li className="flex items-center gap-2">
          <IconPlay className="size-4" />
          <span>Video full HD</span>
        </li>
        <li className="flex items-center gap-2">
          <IconUsers className="size-4" />
          <span>Có nhóm hỗ trợ</span>
        </li>
        <li className="flex items-center gap-2">
          <IconStudy className="size-4" />
          <span>Tài liệu kèm theo</span>
        </li>
      </ul>
      <ButtonEnroll
        user={findUser ? JSON.parse(JSON.stringify(findUser)) : null}
        courseId={JSON.parse(JSON.stringify(data._id))}
        amount={data.price}
      />
    </div>
  );
};

export default CourseWidget;
