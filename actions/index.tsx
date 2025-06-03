"use server"

import { Character, CharactersResponse, Episode } from "@/lib/types";

export async function allUsers(): Promise<Character[]> {
  const res = await fetch("https://rickandmortyapi.com/api/character");
  const users: CharactersResponse = await res.json();
  return users.results;
}

export async function getUserById(id: string): Promise<Character> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const user: Character = await res.json();
  return user;
}

export async function getEpisodeByUrl(url: string): Promise<Episode> {
  const res = await fetch(url);
  const episode: Episode = await res.json();
  return episode;
}
