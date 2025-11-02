// import Footer from "./_components/footer/page";
// import Navbar from "./_components/navbar/page";
// import LoadingWrapper from "./_components/LoadingWrapper";
// import "./globals.css";

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <head>
//         <title>My App</title>
//       </head>
//       <body>
//         <Navbar />
//         <div className="flex flex-col justify-between h-screen">
//           <div className="w-full mx-auto">
//             <LoadingWrapper>{children}</LoadingWrapper>
//           </div>
//           <div>
//             <Footer />
//           </div>
//         </div>
//       </body>
//     </html>
//   );
// }

"use client";

import { usePathname } from "next/navigation";
import Footer from "./_components/footer/page";
import Navbar from "./_components/navbar/page";
import LoadingWrapper from "./_components/LoadingWrapper";
import "./globals.css";

import { Toaster } from "react-hot-toast";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isDashboard = pathname.includes("dashboard");

  return (
    <html lang="en">
      <head>
        <title>My App</title>
      </head>
      <body>
        {!isDashboard && <Navbar />}
        <div className="flex flex-col justify-between h-screen">
          <div className="w-full mx-auto">
            <LoadingWrapper>{children}</LoadingWrapper>
          </div>
          <div>{!isDashboard && <Footer />}</div>
        </div>
      </body>
    </html>
  );
}
