import { allUsers } from "@/actions";
import CharacterList from "@/components/CharacterList";
import DoubtsCarousel from "@/components/DoubtsCarousel";

export default async function Home() {
  const users = await allUsers();

  return (
    <main>
      <DoubtsCarousel />
      <div className="container mx-auto px-4 py-8">
        <CharacterList users={users}/>
      </div>
    </main>
  );
}
