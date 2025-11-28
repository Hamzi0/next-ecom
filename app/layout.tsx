// app/layout.tsx
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="bg-white shadow-md sticky top-0 z-10">
          <div className="container mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-extrabold text-indigo-700 tracking-wider">
              ECOM-PRO
            </h1>
            <nav className="text-gray-600 font-medium">
              <span className="hidden sm:inline">Product Management</span>
            </nav>
          </div>
        </header>
        {/* Added background class to this main container for styling */}
        <div className="pt-8 pb-16 min-h-[calc(100vh-68px)] bg-gray-50"> 
          {children}
        </div>
      </body>
    </html>
  );
}