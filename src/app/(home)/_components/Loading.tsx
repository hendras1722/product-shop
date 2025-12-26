export default function LoadingAnimation() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative h-fit min-w-12 w-fit text-4xl font-bold tracking-[0.25ch] z-0 text-white bg-black p-6 rounded-lg overflow-hidden">
        <p className="text">Loading...</p>
        <div className="absolute h-3/4 aspect-square left-0 top-1/2 -translate-y-1/2 rounded-[20%] bg-white/10 backdrop-invert animate-move"></div>
      </div>

      <style jsx>{`
        @keyframes move {
          0% {
            left: 0;
          }
          50% {
            left: calc(100% - 2.25rem);
          }
          100% {
            left: 0;
          }
        }
        .animate-move {
          animation: move 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}