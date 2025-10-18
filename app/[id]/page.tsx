import { getEpisodeByUrl, getUserById } from '@/actions';
import React from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image';
import Link from 'next/link';
import { Character, Episode } from '@/lib/types';

interface CharacterDetailParams {
  params: Promise<{
    id: string;
  }>;
}

export default async function CharacterDetail({ params }: CharacterDetailParams) {
  const { id } = await params;
  const user: Character = await getUserById(id);
  const episodePromises = user.episode.map((ep: string) => getEpisodeByUrl(ep));
  const episodes: Episode[] = await Promise.all(episodePromises);

  return (
    <div className="container mx-auto px-4 py-8">
      <Link className="inline-block mb-6 text-blue-600 hover:text-blue-800" href="/">&#8592; Go Back</Link>
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>{user.name}</CardTitle>
          <CardDescription>Species: {user.species}</CardDescription>
          <CardDescription>Status: {user.status}</CardDescription>
          <CardAction>Gender: {user.gender}</CardAction>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row gap-6">
          <Image
            src={user.image}
            alt={user.name}
            width={200}
            height={200}
            className="rounded-md"
          />
          <div>
            <p className="mb-2"><span className="font-medium">Origin:</span> {user.origin.name}</p>
            <p className="mb-2"><span className="font-medium">Location:</span> {user.location.name}</p>
            {user.type && <p className="mb-2"><span className="font-medium">Type:</span> {user.type}</p>}
          </div>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold mb-4">Episodes:</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {episodes.map((ep) => (
          <Card key={ep.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-lg">{ep.name}</CardTitle>
              <CardDescription>{ep.episode}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Air Date: {ep.air_date}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
