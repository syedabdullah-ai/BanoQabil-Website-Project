import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
const Layout = ({children}) => <div className="min-h-screen flex flex-col"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:text-blue-700 focus:p-3">Skip to content</a><Navbar/><div role="note" className="mt-16 bg-yellow-100 text-yellow-950 text-center px-3 py-2 text-xs sm:text-sm font-semibold">Unofficial educational portfolio demo — not affiliated with Bano Qabil and not real admissions. Use test data only.</div><main id="main-content" className="flex-grow">{children}</main><Footer/></div>;
export default Layout;
