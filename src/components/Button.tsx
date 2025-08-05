import type { ReactNode } from "react";

type ButtonProps = {
  onClick: React.MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
};

function Button({ onClick, children }: ButtonProps) {
  return (
    <button
      className="py-2 px-1 bg-zinc-800 border-zinc-700 border-2 rounded hover:bg-zinc-600 hover:cursor-pointer"
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
