import React from "react";
import { ButtonProps } from "@/types/types";

export const Button: React.FC<ButtonProps> = ({
  Type,
  title,
  clickHandler,
  disabled,
}) => {
  return (
    <button
      className="w-[160px] bg-electricBlue shadow-md text-white py-3 rounded-[25px] hover:bg-blue-600 transition-all duration-200 font-medium"
      onClick={clickHandler}
      type={Type}
      disabled={disabled}
    >
      {title}
    </button>
  );
};
