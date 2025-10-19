import { allUsers } from "@/actions";
import CharacterList from "@/components/CharacterList";
import Link from "next/link";

export default async function Home() {
  const users = await allUsers();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link 
          href="/consultation" 
          className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition-colors duration-200"
        >
          View Consultation Component
        </Link>
      </div>
      <CharacterList users={users}/>
    </main>
  );
}
