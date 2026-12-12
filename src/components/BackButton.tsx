type BackButtonProps = {
  onClick: () => void;
  label: string;
};

export default function BackButton({ onClick, label }: BackButtonProps) {
  return (
    <button className="back-button" onClick={onClick} type="button">
      {label}
    </button>
  );
}
