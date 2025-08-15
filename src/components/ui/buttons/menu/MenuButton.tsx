import cn from "classnames";
import { t } from "@/services/Locale/LocaleService";
import style from "./MenuButtom.module.scss";

interface CheckboxProps {
  isHideTryForFreeDesctop?: boolean;
  togglePanel: () => void;
  isPanelOpen: boolean;
}

const MenuButton: React.FC<CheckboxProps> = ({
  isHideTryForFreeDesctop,
  togglePanel,
  isPanelOpen,
}) => (
  <div
    className={cn(style.menuWrap, isHideTryForFreeDesctop && style.menuWrapMod)}
    onClick={togglePanel}
    aria-hidden="true"
  >
    <div className={style.menuWrapDecor}>
      <span
        className={
          isPanelOpen ? style.menuWrapDecorItemTop : style.menuWrapDecorItem
        }
      />
      <span
        className={
          isPanelOpen ? style.menuWrapDecorItemBottom : style.menuWrapDecorItem
        }
      />
    </div>
    <span className={style.menuTitle}>{t("Header.menu")}</span>
  </div>
);

export default MenuButton;
