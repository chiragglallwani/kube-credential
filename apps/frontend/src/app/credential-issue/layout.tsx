import Navbar from "@/components/navbar";

export default function CredentialIssueLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="bg-white w-screen h-screen">
      <Navbar />
      {children}
    </main>
  );
}
