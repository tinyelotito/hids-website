import { PageTransition } from "@/components/layout/PageTransition";

// A template re-mounts on every navigation, which lets each new page fade in.
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
