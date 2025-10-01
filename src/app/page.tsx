import Greeting from "@/components/greeting/greeting";

export default function Home() {
  return (
    <div className="text-center p-8">
      <h1 className="text-4xl font-bold mb-4">Welcome to Blog Admin!</h1>
      <p className="text-lg text-gray-700">This page is a Server Component.</p>
      <Greeting />
    </div>
  );
}
