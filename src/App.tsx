import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Header, ProfileCard } from "./components";

function App() {
  const queryClient = new QueryClient();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Header />
        <ProfileCard />
      </QueryClientProvider>
    </>
  );
}

export default App;
