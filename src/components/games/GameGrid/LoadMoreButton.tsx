"use client";

type LoadMoreButtonProps = {
  onLoadMore: () => void;
  isLoading: boolean;
  className?: string;
  label?: string;
  loadingLabel?: string;
};

export function LoadMoreButton({
  onLoadMore,
  isLoading,
  className = "",
  label = "Load More",
  loadingLabel = "Loading...",
}: LoadMoreButtonProps) {
  return (
    <div className="mt-6 mb-10 flex justify-center">
      <button
        type="button"
        onClick={onLoadMore}
        disabled={isLoading}
        aria-busy={isLoading}
        className={`
          px-6 py-3 rounded-md
          bg-indigo-600 text-white font-medium
          transition-colors
          hover:bg-indigo-700
          disabled:bg-gray-400
          disabled:cursor-not-allowed
          focus:outline-none
          focus:ring-2
          focus:ring-indigo-500
          focus:ring-offset-2
          ${className}
        `}
      >
        {isLoading ? loadingLabel : label}
      </button>
    </div>
  );
}
