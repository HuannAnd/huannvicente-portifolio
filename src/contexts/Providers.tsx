"use client";

<<<<<<< HEAD
import LenisProvider from "./LenisProvider"
import NavigationContextProvider from "./NavigationContextProvider"
import CursorFollowerProvider from "./CursorFollowerProvider"
=======
import NavigationContextProvider from "./NavigationContextProvider"
import CursorFollowerProvider from "./CursorFollowerProvider"
import LocomotiveScrollProvider from "./LocomotiveScrollProvider"
>>>>>>> d7fafb4016881d3e90ab75fc03c4878f13f9401c
import PageTransitionProvider from "./PageTransitionProvider"

interface ProvidersProps extends React.PropsWithChildren { }

export default function Providers({ children }: ProvidersProps) {
  return (
    <CursorFollowerProvider>
      <NavigationContextProvider>
<<<<<<< HEAD
          <LenisProvider><PageTransitionProvider>
            {children}
          </PageTransitionProvider></LenisProvider>
      </NavigationContextProvider>
    </CursorFollowerProvider>
  )
}
=======
        {/* <LocomotiveScrollProvider> */}
          <PageTransitionProvider>
            {children}
          </PageTransitionProvider>
        {/* </LocomotiveScrollProvider> */}
      </NavigationContextProvider>
    </CursorFollowerProvider>
  )
}
>>>>>>> d7fafb4016881d3e90ab75fc03c4878f13f9401c
