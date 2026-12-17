// React
import { StrictMode } from "react";

// React DOM
import { createRoot } from "react-dom/client";

// Tanstack Query
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Views
import { App } from "@/views/App.jsx";

// CSS
import "@/assets/css/index.css";

const root = createRoot(document.getElementById("root"));
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60 * 24,
      cacheTime: 1000 * 60 * 60,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: 2,
    },
  },
});

root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
