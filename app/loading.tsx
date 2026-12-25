import LoadingState from "@/components/loading-state";

// Shown in place of any page that's still on its way (slow connection or slow data); the navigation
// stays put. It fades in after a short wait (.loading-screen in globals.css), so quick loads never flash it.
export default function Loading() {
  return (
    <div className="loading-screen flex min-h-[calc(100svh-9rem)] items-center justify-center px-4">
      <LoadingState />
    </div>
  );
}
