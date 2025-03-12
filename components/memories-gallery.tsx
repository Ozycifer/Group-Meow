"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Heart, Calendar, User, Clock, Filter, ChevronLeft, Star, Sparkles } from "lucide-react"

// Danh sách kỷ niệm sinh nhật
const birthdayMemories = [
  {
    id: 1,
    src: "/12.webp",
    title: "Sinh nhật Bảo Bảo 2024",
    date: "16/02/2024",
    member: "Bảo Bảo",
    description: "Loading...",
    likes: 24,
    category: "2024",
  },
  {
    id: 2,
    src: "/KAnh.png",
    title: "Loading...",
    date: "29/11/2023",
    member: "Kiều Anh",
    description: "Loading...",
    likes: 18,
    category: "2023",
  },
  {
    id: 3,
    src: "/Hải.png",
    title: "Loading...",
    date: "23/10/2023",
    member: "Văn Hải",
    description: "Loading...",
    likes: 15,
    category: "2023",
  },
]

// Cập nhật hàm MemoriesGallery để sử dụng localStorage cho lượt thích
export function MemoriesGallery() {
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedMemory, setSelectedMemory] = useState(null)
  const [likedMemories, setLikedMemories] = useState(() => {
    // Kiểm tra xem có đang ở môi trường client không
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("likedMemories")
      return saved ? JSON.parse(saved) : {}
    }
    return {}
  })

  // Thêm useEffect để lưu likedMemories vào localStorage khi nó thay đổi
  useEffect(() => {
    localStorage.setItem("likedMemories", JSON.stringify(likedMemories))
  }, [likedMemories])

  // Lọc kỷ niệm theo năm
  const filteredMemories =
    selectedFilter === "all"
      ? birthdayMemories
      : birthdayMemories.filter((memory) => memory.category === selectedFilter)

  // Xử lý like
  const handleLike = (memoryId) => {
    const newLikedMemories = {
      ...likedMemories,
      [memoryId]: !likedMemories[memoryId],
    }
    setLikedMemories(newLikedMemories)
    localStorage.setItem("likedMemories", JSON.stringify(newLikedMemories))
  }

  // Hiệu ứng animation cho danh sách
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  }

  return (
    <div className="w-full">
      {selectedMemory ? (
        // Chi tiết kỷ niệm
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <motion.div whileHover={{ x: -3 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedMemory(null)}
                className="text-pink-500 hover:text-pink-600 hover:bg-pink-50 dark:text-pink-400 dark:hover:text-pink-300 dark:hover:bg-pink-900/20 flex items-center gap-1 font-medium"
              >
                <ChevronLeft className="h-4 w-4" /> Quay lại
              </Button>
            </motion.div>

            <Badge className="bg-gradient-to-r from-pink-100 to-pink-200 text-pink-600 dark:from-pink-900 dark:to-pink-800 dark:text-pink-300 px-3 py-1">
              {selectedMemory.category}
            </Badge>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              className="relative rounded-xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-purple-500/20 opacity-50"></div>
              <Image
                src={selectedMemory.src || "/placeholder.svg"}
                alt={selectedMemory.title}
                width={500}
                height={500}
                className="w-full h-auto object-cover rounded-xl"
              />

              {/* Sparkles decoration */}
              <motion.div
                className="absolute top-2 right-2 text-yellow-400"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
              >
                <Sparkles className="h-6 w-6" />
              </motion.div>

              <motion.div
                className="absolute bottom-2 left-2 text-pink-400"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.3 }}
              >
                <Sparkles className="h-6 w-6" />
              </motion.div>
            </motion.div>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
                {selectedMemory.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                <Badge className="bg-gradient-to-r from-pink-100 to-pink-200 text-pink-600 hover:from-pink-200 hover:to-pink-300 dark:from-pink-900 dark:to-pink-800 dark:text-pink-300 flex items-center gap-1 px-3 py-1">
                  <Calendar className="h-3.5 w-3.5" /> {selectedMemory.date}
                </Badge>
                <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-600 hover:from-blue-200 hover:to-blue-300 dark:from-blue-900 dark:to-blue-800 dark:text-blue-300 flex items-center gap-1 px-3 py-1">
                  <User className="h-3.5 w-3.5" /> {selectedMemory.member}
                </Badge>
                <Badge className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-600 hover:from-purple-200 hover:to-purple-300 dark:from-purple-900 dark:to-purple-800 dark:text-purple-300 flex items-center gap-1 px-3 py-1">
                  <Clock className="h-3.5 w-3.5" /> {selectedMemory.category}
                </Badge>
              </div>

              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{selectedMemory.description}</p>

              <div className="flex items-center gap-2">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`${likedMemories[selectedMemory.id] ? "text-pink-500 bg-pink-50 dark:bg-pink-900/20" : "text-gray-500 dark:text-gray-400"} hover:text-pink-600 hover:bg-pink-50 dark:hover:text-pink-300 dark:hover:bg-pink-900/20 flex items-center gap-1 font-medium`}
                    onClick={() => handleLike(selectedMemory.id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${likedMemories[selectedMemory.id] ? "fill-pink-500 dark:fill-pink-400" : ""}`}
                    />
                    {likedMemories[selectedMemory.id] ? selectedMemory.likes + 1 : selectedMemory.likes} lượt thích
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-yellow-500 hover:text-yellow-600 hover:bg-yellow-50 dark:text-yellow-400 dark:hover:text-yellow-300 dark:hover:bg-yellow-900/20 flex items-center gap-1 font-medium"
                  >
                    <Star className="h-4 w-4" /> Đánh dấu
                  </Button>
                </motion.div>
              </div>

              <div className="pt-4 border-t border-pink-100 dark:border-pink-800">
                <h4 className="font-bold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-pink-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                  </svg>
                  Bình luận
                </h4>
                <div className="bg-pink-50/50 dark:bg-pink-900/10 rounded-lg p-3 border border-pink-100 dark:border-pink-800">
                  <p className="text-gray-500 dark:text-gray-400 text-sm italic">
                    Tính năng bình luận sẽ có trong phiên bản tiếp theo.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        // Danh sách kỷ niệm
        <>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text flex items-center gap-2">
              <Calendar className="h-5 w-5 text-pink-500" />
              Tất cả kỷ niệm sinh nhật
            </h3>

            <div className="relative">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="text-pink-500 border-pink-200 hover:bg-pink-50 dark:border-pink-800 dark:text-pink-400 dark:hover:bg-pink-900/20 flex items-center gap-1 font-medium"
                >
                  <Filter className="h-4 w-4" /> Lọc
                </Button>
              </motion.div>

              <AnimatePresence>
                {showFilters && (
                  <motion.div
                    className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-pink-100 dark:border-pink-800 p-2 z-10"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex flex-col gap-1">
                      <Button
                        variant={selectedFilter === "all" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => {
                          setSelectedFilter("all")
                          setShowFilters(false)
                        }}
                        className={
                          selectedFilter === "all"
                            ? "bg-gradient-to-r from-pink-500 to-purple-500"
                            : "text-gray-600 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400"
                        }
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
                        className={
                          selectedFilter === "2024"
                            ? "bg-gradient-to-r from-pink-500 to-purple-500"
                            : "text-gray-600 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400"
                        }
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
                        className={
                          selectedFilter === "2023"
                            ? "bg-gradient-to-r from-pink-500 to-purple-500"
                            : "text-gray-600 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400"
                        }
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
                        className={
                          selectedFilter === "2022"
                            ? "bg-gradient-to-r from-pink-500 to-purple-500"
                            : "text-gray-600 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-400"
                        }
                      >
                        2022
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredMemories.map((memory) => (
              <motion.div
                key={memory.id}
                className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
                variants={itemVariants}
                onClick={() => setSelectedMemory(memory)}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="aspect-square relative">
                  <Image src={memory.src || "/placeholder.svg"} alt={memory.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <p className="text-white text-sm font-bold">{memory.title}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-white/90 text-xs">{memory.date}</p>
                      <div className="flex items-center gap-1 text-white/90 text-xs">
                        <Heart className={`h-3 w-3 ${likedMemories[memory.id] ? "fill-pink-400" : ""}`} />
                        {likedMemories[memory.id] ? memory.likes + 1 : memory.likes}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-2 left-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-pink-500 dark:text-pink-400 text-xs font-bold py-1 px-2 rounded-md shadow-sm">
                  {memory.category}
                </div>

                {/* Hover effect */}
                <motion.div
                  className="absolute inset-0 border-2 border-transparent group-hover:border-pink-400 rounded-xl pointer-events-none"
                  initial={false}
                  animate={{
                    scale: likedMemories[memory.id] ? [1, 1.05, 1] : 1,
                    transition: { duration: 0.3 },
                  }}
                />
              </motion.div>
            ))}
          </motion.div>

          {filteredMemories.length === 0 && (
            <motion.div
              className="text-center py-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block mb-4">
                <Image
                  src="/cryy.webp"
                  alt="Không có kỷ niệm"
                  width={100}
                  height={100}
                  className="mx-auto drop-shadow-md"
                />
              </div>
              <p className="text-gray-500 dark:text-gray-400 italic">Không có kỷ niệm nào trong năm {selectedFilter}</p>
            </motion.div>
          )}
        </>
      )}
    </div>
  )
}

