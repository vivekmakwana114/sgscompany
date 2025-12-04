"use client";
import React from "react";
import QuoteForm from "./QuoteForm";

export default function QuoteModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-999 flex justify-center items-center p-4"
        onClick={onClose}>
            
            <div className="bg-white rounded-xl w-full max-w-5xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
                <QuoteForm onClose={onClose} />
            </div>
        </div>
    );
}
