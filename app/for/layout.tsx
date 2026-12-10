import DemoTracker from "@/components/DemoTracker";

// v62: every /for/<slug> page logs its visits (components/DemoTracker.tsx).
export default function ForLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <DemoTracker />
    </>
  );
}
