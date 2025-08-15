import style from "./Select.module.scss";

export interface Options {
  text: string;
  value: string | undefined;
  props?: Record<string, boolean>;
}

interface SelectProps {
  value: string | number;
  id: string;
  options: Options[];
  placeholder?: React.ReactNode;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select: React.FC<SelectProps> = ({
  value,
  onChange,
  options,
  placeholder,
  ...props
}) => (
  <div className={style.select} id="select">
    {value === "" && <p className={style.placeholder}>{placeholder}</p>}
    <select {...props} value={value} onChange={onChange} id="subject">
      {options.map((item) => (
        <option value={item?.value} key={item?.text} {...item?.props}>
          {item?.text}
        </option>
      ))}
    </select>
  </div>
);

export default Select;
