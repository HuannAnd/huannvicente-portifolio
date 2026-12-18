"use client";

import LenisProvider from "./LenisProvider"
import NavigationContextProvider from "./NavigationContextProvider"
import CursorFollowerProvider from "./CursorFollowerProvider"
import PageTransitionProvider from "./PageTransitionProvider"

interface ProvidersProps extends React.PropsWithChildren { }

export default function Providers({ children }: ProvidersProps) {
  return (
    <CursorFollowerProvider>
      <NavigationContextProvider>
          <LenisProvider><PageTransitionProvider>
            {children}
          </PageTransitionProvider></LenisProvider>
      </NavigationContextProvider>
    </CursorFollowerProvider>
  )
}
