import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Home from "@/pages/Home";
import Journal from "@/pages/Journal";
import NotFound from "@/pages/NotFound";
import { getAppState } from "@/lib/storage";

export default function App() {
  useEffect(() => {
    const state = getAppState();
    document.documentElement.setAttribute("data-theme", state.theme || "pink");
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/journal/:id" element={<Journal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            borderRadius: "16px",
            fontFamily: "Inter, system-ui, sans-serif",
          },
        }}
      />
    </BrowserRouter>
  );
}
