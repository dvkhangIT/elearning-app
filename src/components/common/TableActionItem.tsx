import { commonClassName } from "@/constants";
import React from "react";
import { IconDelete, IconEdit, IconEye, IconStudy } from "../icons";
import Link from "next/link";
type TableActionIcon = "edit" | "delete" | "view" | "study";
const TableActionItem = ({
  onClick,
  type,
  url,
  target,
}: {
  onClick?: () => void;
  type: TableActionIcon;
  url?: string;
  target?: string;
}) => {
  const icon: Record<TableActionIcon, any> = {
    edit: <IconEdit />,
    delete: <IconDelete />,
    view: <IconEye />,
    study: <IconStudy />,
  };
  if (url)
    return (
      <Link target={target} href={url} className={commonClassName.action}>
        {icon[type]}
      </Link>
    );
  return (
    <button className={commonClassName.action} onClick={onClick}>
      {icon[type]}
    </button>
  );
};

export default TableActionItem;
