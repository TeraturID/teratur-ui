export const LoadingSkeleton = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-brand-light border-t-brand rounded-full animate-spin" />
        <p className="text-[#525252] font-medium animate-pulse">Memuat Teratur.id...</p>
      </div>
    </div>
  );
};
