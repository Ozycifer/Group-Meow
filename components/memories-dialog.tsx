"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"
import Image from "next/image"
import { Heart, Calendar, User, Clock } from "lucide-react"

// Danh sách kỷ niệm sinh nhật
const birthdayMemories = [
  {
    id: 1,
    src: "/12.webp",
    title: "Sinh nhật Bảo Bảo 24",
    date: "16/02/2024",
    member: "Bảo Bảo",
    description: "Buổi tiệc sinh nhật đáng nhớ với bánh kem và những người bạn thân thiết.",
    likes: 24,
    category: "2024",
  },
  {
    id: 2,
    src: "/KAnh.png",
    title: "Tiệc sinh nhật Kiều Anh",
    date: "29/11/2023",
    member: "Kiều Anh",
    description: "Kỷ niệm tuổi mới với những món quà bất ngờ từ mọi người.",
    likes: 18,
    category: "2023",
  },
  {
    id: 3,
    src: "/Hải.png",
    title: "Văn Hải đón tuổi mới",
    date: "23/10/2023",
    member: "Văn Hải",
    description: "Buổi offline nhỏ nhưng đầy ý nghĩa cùng những người bạn thân thiết.",
    likes: 15,
    category: "2023",
  },
  {
    id: 4,
    src: "/HD.webp",
    title: "Hoàng Du & những người bạn",
    date: "26/08/2023",
    member: "Hoàng Du",
    description: "Bữa tiệc đầy bất ngờ và niềm vui không ngừng.",
    likes: 20,
    category: "2023",
  },
  {
    id: 5,
    src: "/HM.webp",
    title: "Hoàng Minh & bánh kem",
    date: "26/09/2023",
    member: "Hoàng Minh",
    description: "Chiếc bánh kem đặc biệt và những lời chúc từ bạn bè.",
    likes: 17,
    category: "2023",
  },
  {
    id: 6,
    src: "/zxc.webp",
    title: "Bữa tiệc bất ngờ",
    date: "14/02/2024",
    member: "Nhóm",
    description: "Bữa tiệc kết hợp Valentine và sinh nhật đầy bất ngờ.",
    likes: 22,
    category: "2024",
  },
  {
    id: 7,
    src: "/TH1.webp",
    title: "Kỷ niệm đáng nhớ",
    date: "10/05/2023",
    member: "Tịnh Hương",
    description: "Những khoảnh khắc đáng nhớ trong ngày đặc biệt.",
    likes: 16,
    category: "2023",
  },
  {
    id: 8,
    src: "/PT.png",
    title: "Offline party",
    date: "18/06/2023",
    member: "Phát Trương",
    description: "Buổi offline đầy ắp tiếng cười và niềm vui.",
    likes: 19,
    category: "2023",
  },
  {
    id: 9,
    src: "/12.jpg",
    title: "Sinh nhật trực tuyến",
    date: "03/07/2022",
    member: "Nhóm",
    description: "Buổi sinh nhật trực tuyến đầu tiên của nhóm trong mùa dịch.",
    likes: 14,
    category: "2022",
  },
  {
    id: 10,
    src: "/animeow.jpg",
    title: "Kỷ niệm thành lập nhóm",
    date: "11/08/2022",
    member: "Nhóm",
    description: "Ngày kỷ niệm thành lập nhóm với nhiều hoạt động thú vị.",
    likes: 25,
    category: "2022",
  },
  {
    id: 11,
    src: "/8276765.jpg",
    title: "Tiệc cuối năm",
    date: "30/12/2022",
    member: "Nhóm",
    description: "Bữa tiệc tổng kết năm cũ, chào đón năm mới.",
    likes: 21,
    category: "2022",
  },
  {
    id: 12,
    src: "/8276704.jpg",
    title: "Kỷ niệm đặc biệt",
    date: "14/02/2023",
    member: "Nhóm",
    description: "Kỷ niệm đặc biệt với những hoạt động thú vị và đáng nhớ.",
    likes: 23,
    category: "2023",
  },
]

export function MemoriesDialog({ open, onOpenChange }) {
  const [selectedTab, setSelectedTab] = useState("all")
  const [selectedMemory, setSelectedMemory] = useState(null)

  useEffect(() => {
    console.log("Dialog open state:", open)
  }, [open])

  // Lọc kỷ niệm theo tab
  const filteredMemories =
    selectedTab === "all" ? birthdayMemories : birthdayMemories.filter((memory) => memory.category === selectedTab)

  // Xử lý khi click vào một kỷ niệm
  const handleMemoryClick = (memory) => {
    setSelectedMemory(memory)
  }

  // Xử lý khi đóng chi tiết kỷ niệm
  const handleCloseDetail = () => {
    setSelectedMemory(null)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[900px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-pink-500 flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Tất cả kỷ niệm sinh nhật
          </DialogTitle>
          <DialogDescription>
            Những khoảnh khắc đáng nhớ trong các buổi tiệc sinh nhật của thành viên nhóm.
          </DialogDescription>
        </DialogHeader>

        {selectedMemory ? (
          <div className="mt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCloseDetail}
              className="mb-4 text-pink-500 hover:text-pink-600 hover:bg-pink-50"
            >
              ← Quay lại
            </Button>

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
                <h3 className="text-xl font-bold text-pink-600">{selectedMemory.title}</h3>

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
          <>
            <Tabs defaultValue="all" className="mt-4" onValueChange={setSelectedTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="all">Tất cả</TabsTrigger>
                <TabsTrigger value="2024">2024</TabsTrigger>
                <TabsTrigger value="2023">2023</TabsTrigger>
                <TabsTrigger value="2022">2022</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedTab} className="mt-0">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {filteredMemories.map((memory) => (
                    <motion.div
                      key={memory.id}
                      className="relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                      whileHover={{ y: -5, scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => handleMemoryClick(memory)}
                    >
                      <div className="aspect-square relative">
                        <Image
                          src={memory.src || "/placeholder.svg"}
                          alt={memory.title}
                          fill
                          className="object-cover"
                        />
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
              </TabsContent>
            </Tabs>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

