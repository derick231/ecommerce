"use client"

import { MagnifyingGlassIcon} from "@phosphor-icons/react"

const SearchBar = () => {
  return (
    <div className="hidden md:flex items-center gap-2 rounded-md ring-1 ring-gray-200 px-2 py-1 shadow-md" >
        <MagnifyingGlassIcon size={20} className="text-gray-500"/>
        <input id="search" placeholder="Search..." className="text-sm outline-0"/>
    </div>
  )
}

export default SearchBar