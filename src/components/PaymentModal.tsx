import type { PartialMintQuoteResponse } from "@cashu/cashu-ts";
import { createPortal } from "react-dom";

interface ModalProps {
  quote?: PartialMintQuoteResponse;
  setQuote: React.Dispatch<
    React.SetStateAction<PartialMintQuoteResponse | undefined>
  >;
}

function PaymentModal({ quote, setQuote }: ModalProps) {
  if (!quote) return null;

  function onClose() {
    setQuote(undefined);
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      {/* Modal content */}
      <div className="relative bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          ×
        </button>
      </div>
    </div>,
    document.body,
  );
}

export default PaymentModal;
