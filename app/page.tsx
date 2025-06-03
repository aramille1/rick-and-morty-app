import { allUsers } from "@/actions";
import CharacterList from "@/components/CharacterList";

export default async function Home() {
  const users = await allUsers();

  return (
    <main className="container mx-auto px-4 py-8">
      <CharacterList users={users}/>
    </main>
  );
}
