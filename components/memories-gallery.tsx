"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import Image from "next/image"
import { Heart, Calendar, User, Clock, Filter, ChevronLeft } from "lucide-react"

// Danh sách kỷ niệm sinh nhật
const birthdayMemories = [
  {
    id: 1,
    src: "/12.webp",
    title: "Sinh nhật Bảo Bảo 2024",
    date: "16/02/2004",
    member: "Bảo Bảo",
    description: "ghi gì đó.",
    likes: 0,
    category: "2024",
  },
  {
    id: 2,
    src: "/KAnh.png",
    title: "Sinh nhật",
    date: "00/00/0000",
    member: "Kiều Anh",
    description: "ghi gì đó.",
    likes: 18,
    category: "2023",
  },
  {
    id: 3,
    src: "/Hải.png",
    title: "Sinh nhật",
    date: "23/10/2023",
    member: "Văn Hải",
    description: "ghi gì đó.",
    likes: 15,
    category: "2023",
  },
  {
    id: 4,
    src: "/HD.webp",
    title: "????",
    date: "26/08/2023",
    member: "Hoàng Du",
    description: "ghi gì đó.",
    likes: 20,
    category: "2023",
  },
  {
    id: 5,
    src: "/HM.webp",
    title: "???",
    date: "26/09/2023",
    member: "Hoàng Minh",
    description: "ghi gì đó.",
    likes: 17,
    category: "2023",
  },
  {
    id: 6,
    src: "/zxc.webp",
    title: "Loading...",
    date: "14/02/2024",
    member: "Loading...",
    description: "Loading...",
    likes: 22,
    category: "2024",
  },
  {
    id: 7,
    src: "/TH1.webp",
    title: "Loading...",
    date: "10/05/2023",
    member: "Loading...",
    description: "Loading....",
    likes: 16,
    category: "2023",
  },
  {
    id: 8,
    src: "/PT.png",
    title: "Loading...",
    date: "18/06/2023",
    member: "Loading...",
    description: "Loading....",
    likes: 19,
    category: "2023",
  },
  {
    id: 9,
    src: "/12.jpg",
    title: "Loading...",
    date: "03/07/2022",
    member: "Loading...",
    description: "Loading....",
    likes: 14,
    category: "2022",
  },
  {
    id: 10,
    src: "/animeow.jpg",
    title: "Loading...",
    date: "11/08/2022",
    member: "NLoading...m",
    description: "Loading....",
    likes: 25,
    category: "2022",
  },
  {
    id: 11,
    src: "/8276765.jpg",
    title: "Loading...",
    date: "30/12/2022",
    member: "Nhóm",
    description: "Loading...",
    likes: 21,
    category: "2022",
  },
  {
    id: 12,
    src: "/8276704.jpg",
    title: "Loading...",
    date: "14/02/2023",
    member: "Nhóm",
    description: "Loading....",
    likes: 23,
    category: "2023",
  },
  
]

export function MemoriesGallery() {
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedMemory, setSelectedMemory] = useState(null)

  // Lọc kỷ niệm theo năm
  const filteredMemories =
    selectedFilter === "all"
      ? birthdayMemories
      : birthdayMemories.filter((memory) => memory.category === selectedFilter)

  return (
    <div className="w-full">
      {selectedMemory ? (
        // Chi tiết kỷ niệm
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedMemory(null)}
              className="text-pink-500 hover:text-pink-600 hover:bg-pink-50 flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" /> Quay lại
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="relative rounded-lg overflow-hidden">
              <Image
                src={selectedMemory.src || "/placeholder.svg"}
                alt={selectedMemory.title}
                width={400}
                height={400}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-pink-600 dark:text-pink-400">{selectedMemory.title}</h3>

              <div className="flex flex-wrap gap-2">
                <Badge className="bg-pink-100 text-pink-500 hover:bg-pink-200 flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {selectedMemory.date}
                </Badge>
                <Badge className="bg-blue-100 text-blue-500 hover:bg-blue-200 flex items-center gap-1">
                  <User className="h-3 w-3" /> {selectedMemory.member}
                </Badge>
                <Badge className="bg-purple-100 text-purple-500 hover:bg-purple-200 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {selectedMemory.category}
                </Badge>
              </div>

              <p className="text-gray-600 dark:text-gray-300">{selectedMemory.description}</p>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-pink-500 hover:text-pink-600 hover:bg-pink-50 flex items-center gap-1"
                >
                  <Heart className="h-4 w-4" /> {selectedMemory.likes} lượt thích
                </Button>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Bình luận</h4>
                <p className="text-gray-500 text-sm italic">Tính năng bình luận sẽ có trong phiên bản tiếp theo.</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Danh sách kỷ niệm
        <>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-pink-500 dark:text-pink-300 flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Tất cả kỷ niệm sinh nhật
            </h3>

            <div className="relative">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="text-pink-500 border-pink-200 flex items-center gap-1"
              >
                <Filter className="h-4 w-4" /> Lọc
              </Button>

              {showFilters && (
                <div className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 rounded-md shadow-md border border-gray-200 dark:border-gray-700 p-2 z-10">
                  <div className="flex flex-col gap-1">
                    <Button
                      variant={selectedFilter === "all" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => {
                        setSelectedFilter("all")
                        setShowFilters(false)
                      }}
                      className={selectedFilter === "all" ? "bg-pink-500" : "text-gray-600 dark:text-gray-300"}
                    >
                      Tất cả
                    </Button>
                    <Button
                      variant={selectedFilter === "2024" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => {
                        setSelectedFilter("2024")
                        setShowFilters(false)
                      }}
                      className={selectedFilter === "2024" ? "bg-pink-500" : "text-gray-600 dark:text-gray-300"}
                    >
                      2024
                    </Button>
                    <Button
                      variant={selectedFilter === "2023" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => {
                        setSelectedFilter("2023")
                        setShowFilters(false)
                      }}
                      className={selectedFilter === "2023" ? "bg-pink-500" : "text-gray-600 dark:text-gray-300"}
                    >
                      2023
                    </Button>
                    <Button
                      variant={selectedFilter === "2022" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => {
                        setSelectedFilter("2022")
                        setShowFilters(false)
                      }}
                      className={selectedFilter === "2022" ? "bg-pink-500" : "text-gray-600 dark:text-gray-300"}
                    >
                      2022
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filteredMemories.map((memory) => (
              <motion.div
                key={memory.id}
                className="relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                whileHover={{ y: -5, scale: 1.03 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedMemory(memory)}
              >
                <div className="aspect-square relative">
                  <Image src={memory.src || "/placeholder.svg"} alt={memory.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                    <p className="text-white text-sm font-medium">{memory.title}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-white/80 text-xs">{memory.date}</p>
                      <div className="flex items-center gap-1 text-white/80 text-xs">
                        <Heart className="h-3 w-3" /> {memory.likes}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

