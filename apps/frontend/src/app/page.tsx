import CredentialIssue from "@/app/credential-issue/page";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <main className="bg-white h-screen w-screen">
      <Navbar />
      <CredentialIssue />
    </main>
  );
}
