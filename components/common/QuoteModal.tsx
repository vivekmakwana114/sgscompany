"use client";
import QuoteForm from "./QuoteForm";

export default function QuoteModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-999 flex justify-center items-end lg:items-center p-0 lg:p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full h-full lg:h-auto lg:w-full lg:max-w-5xl lg:rounded-xl relative overflow-y-auto lg:overflow-visible"
        onClick={(e) => e.stopPropagation()}
      >
        <QuoteForm onClose={onClose} />
      </div>
    </div>
  );
}
