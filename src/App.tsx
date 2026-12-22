import { AppShell } from "@/components/app-shell";
import { Toaster } from "@/components/ui/toaster";

export function App({ initialPath }: { initialPath?: string }) {
  return (
    <>
      <AppShell initialPath={initialPath} />
      <Toaster />
    </>
  );
}

export default App;
