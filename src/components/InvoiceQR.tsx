import QRCode from "react-qr-code";

type InvoiceQRProps = {
  invoice: string;
};

function InvoiceQR({ invoice }: InvoiceQRProps) {
  return (
    <div className="bg-white p-2 rounded">
      <QRCode value={invoice} />
    </div>
  );
}

export default InvoiceQR;
