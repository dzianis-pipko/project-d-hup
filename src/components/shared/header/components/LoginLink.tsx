import Link from "next/link";
import { t } from "@/services/Locale/LocaleService";

const LoginLink = ({
  locale,
  closePanel,
  className,
}: {
  locale: string;
  closePanel: () => void;
  className: string;
}) => (
  <Link
    className={className}
    // For test
    href={`https://hyperhub.opserver.store/login?lang=${locale}`}
    // For prod
    // href={`https://dashboard.hyperhub.ai/login?lang=${locale}`}
    onClick={closePanel}
  >
    {t("Header.login")}
  </Link>
);

export default LoginLink;
