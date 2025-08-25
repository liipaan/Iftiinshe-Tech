import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { TbLockPassword } from "react-icons/tb";

const Input = ({ type, icon, label, placeholder, value, onChange }) => {
  const [isPasswordHidden, setIsPasswordHidden] = useState(false);
  return (
    <div>
      <label className="block my-2">{label}</label>
      <div className="flex items-center border border-slate-400 rounded px-4">
        {icon}
        <input value={value}
        onChange={onChange}
          type={
            type === "Password"
              ? isPasswordHidden
                ? "password"
                : "text"
              : type
          }
          className="w-full bg-transparent p-2 outline-none"
          placeholder={placeholder}
        />
        {type === "Password" && (
          <span onClick={() => setIsPasswordHidden(!isPasswordHidden)}>
            {isPasswordHidden ? (
              <IoMdEye size={25} />
            ) : (
              <IoMdEyeOff size={25} />
            )}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
