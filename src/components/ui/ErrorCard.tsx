"use client";

interface ErrorCardProps {
  title: string;
  message: string;
  onRetry?: () => void;
}

export default function ErrorCard({ title, message, onRetry }: ErrorCardProps) {
  return (
    <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 text-center" role="alert">
      <div className="text-4xl mb-3">!</div>
      <h3 className="text-xl font-bold text-red-800 mb-2">{title}</h3>
      <p className="text-lg text-red-700 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-red-600 text-white text-lg font-semibold rounded-xl hover:bg-red-700 active:bg-red-800 transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
