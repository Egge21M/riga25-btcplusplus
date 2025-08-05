import { useState } from "react";
import AmountInput from "./components/AmountInput";
import PaymentModal from "./components/PaymentModal";
import { type MintQuoteResponse } from "@cashu/cashu-ts";

function App() {
  const [quote, setQuote] = useState<MintQuoteResponse | undefined>();

  async function handleSubmit(amount: number) {
    //TODO: Fetch a Cashu quote and set it using setQuote
  }

  return (
    <>
      <main className="absolute inset-0 flex flex-col gap-4 justify-center items-center">
        <h1 className="">Cashu Tips</h1>
        <AmountInput onSubmit={handleSubmit} />
      </main>

      <PaymentModal quote={quote} setQuote={setQuote} />
    </>
  );
}

export default App;
