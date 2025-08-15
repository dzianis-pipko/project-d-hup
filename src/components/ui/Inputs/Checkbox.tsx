import { ChangeEvent } from "react";
import style from "./Input.module.scss";

interface CheckboxProps {
  value?: string | number;
  name: string;
  id: string;
  checked: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ ...props }) => (
  <div className={style.input} id="checkbox">
    <input type="checkbox" {...props} />
  </div>
);

export default Checkbox;
