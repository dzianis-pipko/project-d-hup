import style from "./Textarea.module.scss";

interface TextareaProps {
  id: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  value: string;
}

const Textarea: React.FC<TextareaProps> = ({ onChange, value, ...props }) => (
  <div className={style.textarea} id="textarea">
    <textarea value={value} onChange={onChange} {...props} />
  </div>
);

export default Textarea;
