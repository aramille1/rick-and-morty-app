'use client'
import React, { useState } from 'react'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image from 'next/image'
import Link from 'next/link'
import { SearchBar } from './SearchBar'
import { Character } from '@/lib/types'

interface CharacterListProps {
  users: Character[];
}

export default function CharacterList({ users }: CharacterListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filter characters based on search query
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <div className="w-full">
        <h1 className="text-2xl font-bold mb-4">Character List</h1>
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUsers.map((user) => (
            <Link key={user.id} href={`/${user.id}`}>
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle>{user.name}</CardTitle>
                  <CardDescription>{user.type || 'No type'}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="font-medium">Location: </span>{user.location.name}
                </CardContent>
                <CardFooter>
                  <Image alt={user.name} src={user.image} width={100} height={100} className="rounded-md"/>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
