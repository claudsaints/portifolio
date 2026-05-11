interface IShieldProps {
  label: string;
  color: string;
  logo: string;
  style?: string;
}

const Badge = ({ color, label, logo, style = "for-the-badge" }: IShieldProps) => {
  const badgeUrl = `https://img.shields.io/badge/${encodeURIComponent(label)}-111827?style=for-the-badge&logo=${logo}&logoColor=${color}`;

  return (
    <img
      src={badgeUrl}
      alt={`${label} badge`}
      style={{ marginRight: "5px", borderRadius: "6px"}}
    />
  );
};

export default Badge;