import type { DoseStatus } from "../types";

type DotRowProps = {
  statuses: DoseStatus[];
};

export default function DotRow({ statuses }: DotRowProps) {
  return (
    <span className="dots" aria-hidden="true">
      {statuses.map((status, index) => (
        <i className={status} key={`${status}-${index}`} />
      ))}
    </span>
  );
}
