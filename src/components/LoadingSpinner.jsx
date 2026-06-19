export default function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-cyan border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
