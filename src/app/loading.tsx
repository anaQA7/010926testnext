export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#E85A4F] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#6B6B6B] font-medium">Loading amazing stays...</p>
      </div>
    </div>
  );
}
