// Badge.tsx

import { IconType } from "react-icons";


interface IBadgeProps {
  label: string;
  icon?: IconType;
}

const Badge = ({ label, icon: Icon }: IBadgeProps) => {
  return (
    <span
      className="badge"
    >
      {Icon && <Icon className="text-base" />}
      {label}
    </span>
  );
};

export default Badge;
