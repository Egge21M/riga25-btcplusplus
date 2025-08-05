import { getEncodedToken, type MintQuoteResponse } from "@cashu/cashu-ts";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MINT_URL, wallet } from "../wallet";
import InvoiceQR from "./InvoiceQR";
import Button from "./Button";
import { sendEncryptedDm } from "../nostr";

interface ModalProps {
  quote?: MintQuoteResponse;
  setQuote: React.Dispatch<React.SetStateAction<MintQuoteResponse | undefined>>;
}

function PaymentModal({ quote, setQuote }: ModalProps) {
  const [isPaid, setIsPaid] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (quote) {
      wallet.onMintQuotePaid(
        quote.quote,
        async () => {
          const proofs = await wallet.mintProofs(quote.amount, quote.quote);
          setIsPaid(true);
          const res = await sendEncryptedDm(
            getEncodedToken({ mint: MINT_URL, proofs }),
          );
          console.log(res);
          setSent(true);
        },
        console.error,
      );
    }
  }, [quote]);

  if (!quote) return null;

  const onClose = () => {
    setQuote(undefined);
    setIsPaid(false);
    setSent(false);
  };

  const renderModalContent = () => {
    if (!isPaid) {
      return (
        <div className="text-center">
          <p className="text-white mb-4">Scan to pay</p>
          <InvoiceQR invoice={quote.request} />
          <p className="text-zinc-400 text-sm mt-2">Waiting for payment...</p>
        </div>
      );
    }

    if (sent) {
      return (
        <div className="text-center">
          <div className="text-green-400 text-4xl mb-4">✓</div>
          <p className="text-white text-lg mb-2">Payment received!</p>
          <p className="text-purple-400 mb-4">Successfully sent on Nostr</p>
          <Button onClick={onClose}>Close</Button>
        </div>
      );
    }

    return (
      <div className="text-center">
        <div className="text-green-400 text-4xl mb-4">✓</div>
        <p className="text-white text-lg mb-2">Payment received!</p>
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-400"></div>
          <p className="text-purple-400">Sending on Nostr...</p>
        </div>
      </div>
    );
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      <div className="relative flex flex-col items-center bg-zinc-800 border border-zinc-700 rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-zinc-400 hover:text-white text-xl"
        >
          ×
        </button>

        {renderModalContent()}
      </div>
    </div>,
    document.body,
  );
}

export default PaymentModal;
