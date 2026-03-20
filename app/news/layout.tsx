export default function NewsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
        <h1 className="text-2xl font-bold mb-4">News</h1>
        {children}
    </div>
  );
}