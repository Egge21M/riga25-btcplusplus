import { useRef } from "react";
import Button from "./Button";

type AmountInputProps = {
  onSubmit: (amount: number) => void;
};

function AmountInput({ onSubmit }: AmountInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2 items-center">
        <input
          type="number"
          className="bg-zinc-800 border border-zinc-700  p-2 rounded"
          min={0}
          ref={inputRef}
        />
        <p>SATS</p>
      </div>
      <Button
        onClick={() => {
          const val = inputRef.current?.valueAsNumber;
          if (val) {
            onSubmit(val);
          }
        }}
      >
        Request Invoice
      </Button>
    </div>
  );
}

export default AmountInput;
