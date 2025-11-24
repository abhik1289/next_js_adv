"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export const QueryProvider = ({ children }: { children: React.ReactNode }) => {
  

  const client = new QueryClient();


  
  return (<QueryClientProvider client={client}>Hello</QueryClientProvider>);

};
