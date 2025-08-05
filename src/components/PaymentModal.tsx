import type { PartialMintQuoteResponse } from "@cashu/cashu-ts";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { wallet } from "../wallet";
import InvoiceQR from "./InvoiceQR";

interface ModalProps {
  quote?: PartialMintQuoteResponse;
  setQuote: React.Dispatch<
    React.SetStateAction<PartialMintQuoteResponse | undefined>
  >;
}

function PaymentModal({ quote, setQuote }: ModalProps) {
  const [isPaid, setIsPaid] = useState(false);
  useEffect(() => {
    if (quote) {
      wallet.onMintQuotePaid(
        quote.quote,
        () => {
          console.log("Quote has beed paid!!");
          setIsPaid(true);
        },
        console.error,
      );
    }
  }, [quote]);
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
      <div className="relative flex flex-col  items-center bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <InvoiceQR invoice={quote.request} />
      </div>
    </div>,
    document.body,
  );
}

export default PaymentModal;
