import { useState } from "react";
import AmountInput from "./components/AmountInput";
import PaymentModal from "./components/PaymentModal";
import {
  CashuMint,
  CashuWallet,
  type PartialMintQuoteResponse,
} from "@cashu/cashu-ts";

const MINT_URL = "https://nofees.testnut.cashu.space";
const wallet = new CashuWallet(new CashuMint(MINT_URL));

function App() {
  const [quote, setQuote] = useState<PartialMintQuoteResponse | undefined>();

  async function handleSubmit(amount: number) {
    const quoteRes = await wallet.createMintQuote(amount);
    setQuote(quoteRes);
  }

  return (
    <>
      <main className="absolute inset-0 flex flex-col gap-4 justify-center items-center">
        <h1 className="">Cashu Tips</h1>
        <AmountInput onSubmit={handleSubmit} />
        <button>Send Tip</button>
      </main>

      <PaymentModal quote={quote} setQuote={setQuote} />
    </>
  );
}

export default App;
