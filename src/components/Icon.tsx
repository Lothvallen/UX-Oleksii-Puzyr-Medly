type IconProps = {
  file: string;
  className?: string;
};

const A = "/assets";

export default function Icon({ file, className = "" }: IconProps) {
  return (
    <img
      alt=""
      className={className}
      draggable={false}
      src={`${A}/${file}`}
    />
  );
}
