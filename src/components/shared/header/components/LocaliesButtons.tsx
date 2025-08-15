import cn from "classnames";
import Icons from "@/components/ui/Icons/Icons";
import style from "../header.module.scss";

const LocaliesButtons = ({
  locale,
  handleEnChange,
  handleViChange,
  className,
}: {
  locale: string;
  handleEnChange: () => void;
  handleViChange: () => void;
  className: string;
}) => (
  <div className={className}>
    <button
      className={cn(
        style.localises__Link,
        locale === "en" && style.localises__LinkActive
      )}
      type="button"
      onClick={handleEnChange}
    >
      <Icons
        className={style.localises__Img}
        type="usa"
        alt="United States"
        width={10}
        height={10}
      />
    </button>
    <button
      type="button"
      className={cn(
        style.localises__Link,
        locale === "vi" && style.localises__LinkActive
      )}
      onClick={handleViChange}
    >
      <Icons
        className={style.localises__Img}
        type="vi"
        alt="vietnam"
        width={10}
        height={10}
      />
    </button>
  </div>
);

export default LocaliesButtons;
