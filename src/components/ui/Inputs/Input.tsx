import { ChangeEvent } from "react";
import cn from "classnames";
import style from "./Input.module.scss";

interface InputProps {
  type: "text" | "number" | "email" | "password";
  value: string | number;
  name: string;
  id: string;
  placeholder: string;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  className?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Input: React.FC<InputProps> = ({
  error,
  errorMessage,
  className,
  ...props
}) => (
  <div className={cn(style.input, className)} id="input">
    {error && <p className={style.inputError}>{errorMessage}</p>}
    <input {...props} className={cn(error && style.invalid)} />
  </div>
);

export default Input;
