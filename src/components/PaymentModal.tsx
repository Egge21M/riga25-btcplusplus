import type { PartialMintQuoteResponse } from "@cashu/cashu-ts";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { wallet } from "../wallet";
import InvoiceQR from "./InvoiceQR";
import Button from "./Button";

interface ModalProps {
    quote?: PartialMintQuoteResponse;
    setQuote: React.Dispatch<
        React.SetStateAction<PartialMintQuoteResponse | undefined>
    >;
}

function PaymentModal({ quote, setQuote }: ModalProps) {
    const [isPaid, setIsPaid] = useState(false);
    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);

    async function sendOnNostr() {
        setSending(true);
        // Will be implemented later
        // Simulate async operation for now
        setTimeout(() => {
            setSent(true);
            setSending(false);
        }, 2000);
    }

    useEffect(() => {
        if (quote) {
            wallet.onMintQuotePaid(
                quote.quote,
                () => {
                    setIsPaid(true);
                    sendOnNostr();
                },
                console.error
            );
        }
    }, [quote]);

    if (!quote) return null;

    const onClose = () => {
        setQuote(undefined);
        setIsPaid(false);
        setSent(false);
        setSending(false);
    };

    const renderModalContent = () => {
        if (!isPaid) {
            return (
                <div className="text-center">
                    <p className="text-white mb-4">Scan to pay</p>
                    <InvoiceQR invoice={quote.request} />
                    <p className="text-zinc-400 text-sm mt-2">
                        Waiting for payment...
                    </p>
                </div>
            );
        }

        if (sent) {
            return (
                <div className="text-center">
                    <div className="text-green-400 text-4xl mb-4">✓</div>
                    <p className="text-white text-lg mb-2">Payment received!</p>
                    <p className="text-purple-400 mb-4">
                        Successfully sent on Nostr
                    </p>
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
        document.body
    );
}

export default PaymentModal;
