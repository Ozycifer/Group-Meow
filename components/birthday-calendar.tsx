"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MemoriesGallery } from "./memories-gallery"

// Danh sách sinh nhật của tất cả thành viên
const memberBirthdays = [
  {
    name: "Bảo Bảo",
    date: "16/2",
    avatar: "BB",
    color: "bg-pink-200",
    imageUrl: "zxc.webp",
  },
  {
    name: "Kiều Anh",
    date: "29/11",
    avatar: "KA",
    color: "bg-blue-200",
    imageUrl: "/KAnh.png",
  },
  {
    name: "Văn Hải",
    date: "23/10",
    avatar: "VH",
    color: "bg-purple-200",
    imageUrl: "/Hải.png",
  },
  {
    name: "Hoàng Du",
    date: "26/8",
    avatar: "IK",
    color: "bg-yellow-200",
    imageUrl: "/HD.webp",
  },
  {
    name: "Hoàng Minh",
    date: "26/9",
    avatar: "HM",
    color: "bg-gray-200",
    imageUrl: "/HM.webp",
  },
  {
    name: "Shirakami Fubuki",
    date: "14/2",
    avatar: "SF",
    color: "bg-white",
    imageUrl: "/placeholder.svg?height=96&width=96&text=🦊",
  },
  {
    name: "Demo",
    date: "25/4",
    avatar: "NA",
    color: "bg-red-200",
    imageUrl: "/12.webp",
  },
  {
    name: "Ookami Mio",
    date: "10/5",
    avatar: "OM",
    color: "bg-orange-200",
    imageUrl: "/placeholder.svg?height=96&width=96&text=🐺",
  },
  {
    name: "Tokino Sora",
    date: "18/6",
    avatar: "TS",
    color: "bg-indigo-200",
    imageUrl: "/placeholder.svg?height=96&width=96&text=☀️",
  },
  {
    name: "Hoshimachi Suisei",
    date: "3/7",
    avatar: "HS",
    color: "bg-cyan-200",
    imageUrl: "/placeholder.svg?height=96&width=96&text=💫",
  },
  {
    name: "Amane Kanata",
    date: "12/8",
    avatar: "AK",
    color: "bg-sky-200",
    imageUrl: "/placeholder.svg?height=96&width=96&text=👼",
  },
  {
    name: "Kiryu Coco",
    date: "21/9",
    avatar: "KC",
    color: "bg-orange-200",
    imageUrl: "/placeholder.svg?height=96&width=96&text=🐉",
  },
  {
    name: "Tsunomaki Watame",
    date: "8/10",
    avatar: "TW",
    color: "bg-yellow-100",
    imageUrl: "/placeholder.svg?height=96&width=96&text=🐑",
  },
  {
    name: "Tokoyami Towa",
    date: "17/11",
    avatar: "TT",
    color: "bg-purple-300",
    imageUrl: "/placeholder.svg?height=96&width=96&text=😈",
  },
  {
    name: "Himemori Luna",
    date: "30/12",
    avatar: "HL",
    color: "bg-pink-100",
    imageUrl: "/placeholder.svg?height=96&width=96&text=👑",
  },
  {
    name: "Yukihana Lamy",
    date: "9/1",
    avatar: "YL",
    color: "bg-blue-100",
    imageUrl: "/placeholder.svg?height=96&width=96&text=❄️",
  },
]

// Tên các tháng
const monthNames = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
]

export default function BirthdayCalendar() {
  // Lấy ngày hiện tại
  const today = new Date()

  // State để theo dõi tháng và năm hiện tại
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())

  // State để lưu trữ ngày đầu tiên của tháng và số ngày trong tháng
  const [firstDayOfMonth, setFirstDayOfMonth] = useState(0)
  const [daysInMonth, setDaysInMonth] = useState(0)

  // State để lưu trữ danh sách sinh nhật trong tháng hiện tại
  const [birthdaysInMonth, setBirthdaysInMonth] = useState([])

  // State để lưu trữ thông tin về sinh nhật gần nhất
  const [nextBirthday, setNextBirthday] = useState(null)
  const [daysUntilNextBirthday, setDaysUntilNextBirthday] = useState(0)

  // State để quản lý trạng thái mở/đóng của dialog
  const [showMemoriesDialog, setShowMemoriesDialog] = useState(false)

  // Cập nhật thông tin lịch khi tháng hoặc năm thay đổi
  useEffect(() => {
    // Tính ngày đầu tiên của tháng (0 = Chủ Nhật, 1 = Thứ 2, ...)
    const firstDay = new Date(currentYear, currentMonth, 1).getDay()
    setFirstDayOfMonth(firstDay)

    // Tính số ngày trong tháng
    const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate()
    setDaysInMonth(lastDay)

    // Lọc sinh nhật trong tháng hiện tại
    const birthdays = memberBirthdays.filter((member) => {
      const [day, month] = member.date.split("/").map(Number)
      return month - 1 === currentMonth
    })

    setBirthdaysInMonth(birthdays)

    // Tìm sinh nhật gần nhất
    findNextBirthday()
  }, [currentMonth, currentYear])

  // Tìm sinh nhật gần nhất
  const findNextBirthday = () => {
    const today = new Date()
    const currentDay = today.getDate()
    const currentMonth = today.getMonth() + 1

    // Chuyển đổi danh sách sinh nhật thành đối tượng với ngày, tháng
    const birthdays = memberBirthdays.map((member) => {
      const [day, month] = member.date.split("/").map(Number)

      // Tính toán ngày sinh nhật tiếp theo (năm hiện tại hoặc năm sau)
      let nextBirthdayDate = new Date(today.getFullYear(), month - 1, day)

      // Nếu sinh nhật đã qua, thêm 1 năm
      if (nextBirthdayDate < today) {
        nextBirthdayDate = new Date(today.getFullYear() + 1, month - 1, day)
      }

      // Tính số ngày còn lại
      const diffTime = nextBirthdayDate.getTime() - today.getTime()
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

      return {
        ...member,
        nextDate: nextBirthdayDate,
        daysUntil: diffDays,
      }
    })

    // Sắp xếp theo số ngày còn lại và lấy sinh nhật gần nhất
    birthdays.sort((a, b) => a.daysUntil - b.daysUntil)

    if (birthdays.length > 0) {
      setNextBirthday(birthdays[0])
      setDaysUntilNextBirthday(birthdays[0].daysUntil)
    }
  }

  // Chuyển đến tháng trước
  const goToPreviousMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)
    } else {
      setCurrentMonth(currentMonth - 1)
    }
  }

  // Chuyển đến tháng sau
  const goToNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)
    } else {
      setCurrentMonth(currentMonth + 1)
    }
  }

  // Kiểm tra xem một ngày có phải là ngày sinh nhật không
  const isBirthday = (day) => {
    return birthdaysInMonth.some((member) => {
      const [memberDay] = member.date.split("/").map(Number)
      return memberDay === day
    })
  }

  // Kiểm tra xem một ngày có phải là ngày hôm nay không
  const isToday = (day) => {
    const today = new Date()
    return day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear()
  }

  // Lấy thành viên có sinh nhật vào một ngày cụ thể
  const getBirthdayMember = (day) => {
    return birthdaysInMonth.find((member) => {
      const [memberDay] = member.date.split("/").map(Number)
      return memberDay === day
    })
  }

  return (
    <div className="space-y-8">
      {/* Đếm ngược đến sinh nhật gần nhất */}
      {nextBirthday && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100 dark:border-gray-700 max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 animate-pulse"></div>
                <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <Image
                    src={nextBirthday.imageUrl || `/placeholder.svg?height=100&width=100&text=${nextBirthday.avatar}`}
                    alt={nextBirthday.name}
                    width={100}
                    height={100}
                    className="rounded-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-sm text-pink-500 dark:text-pink-300 font-medium">Sinh nhật tiếp theo</div>
                <h3 className="text-2xl font-bold text-pink-600 dark:text-pink-400 mb-2">{nextBirthday.name}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-3">
                  <Badge className="bg-pink-100 text-pink-500 hover:bg-pink-200">{nextBirthday.date}</Badge>
                  <Badge className="bg-purple-100 text-purple-500 hover:bg-purple-200">
                    {daysUntilNextBirthday === 0 ? "Hôm nay" : `Còn ${daysUntilNextBirthday} ngày`}
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Hãy chuẩn bị quà và lời chúc cho ngày đặc biệt này nhé!
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Lịch sinh nhật */}
      <motion.div
        className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100 dark:border-gray-700"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Điều hướng tháng */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" size="sm" className="border-pink-200 text-pink-500" onClick={goToPreviousMonth}>
            <ChevronLeftIcon className="h-4 w-4 mr-1" /> Tháng trước
          </Button>
          <h3 className="text-xl font-bold text-pink-500 dark:text-pink-300">
            {monthNames[currentMonth]}, {currentYear}
          </h3>
          <Button variant="outline" size="sm" className="border-pink-200 text-pink-500" onClick={goToNextMonth}>
            Tháng sau <ChevronRightIcon className="h-4 w-4 ml-1" />
          </Button>
        </div>

        {/* Lịch */}
        <div className="grid grid-cols-7 gap-2 mb-6 text-center rounded-lg p-4 shadow-sm border border-pink-100 bg-[url('/hi.jpg')] bg-cover bg-center bg-opacity-20 relative">
          <div className="absolute inset-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-[1px] rounded-lg"></div>
          <div className="relative z-10 col-span-7 grid grid-cols-7">
            {/* Tên các ngày trong tuần */}
            {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day, i) => (
              <div key={i} className="text-sm font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}

            {/* Các ngày trong tháng */}
            {Array.from({ length: 42 }, (_, i) => {
              // Tính ngày hiển thị
              const day = i - firstDayOfMonth + 1
              const isCurrentMonth = day > 0 && day <= daysInMonth
              const hasBirthday = isCurrentMonth && isBirthday(day)
              const isTodayDate = isCurrentMonth && isToday(day)

              return (
                <div
                  key={i}
                  className={`relative rounded-lg p-2 ${
                    isCurrentMonth
                      ? isTodayDate
                        ? "bg-pink-100 text-pink-600 font-bold"
                        : "hover:bg-pink-50"
                      : "text-gray-300"
                  } ${hasBirthday ? "cursor-pointer" : ""}`}
                >
                  {isCurrentMonth && (
                    <>
                      <span>{day}</span>
                      {hasBirthday && (
                        <div className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-pink-500"></div>
                      )}
                      {hasBirthday && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center z-10">
                          <span className="text-xs">🎂</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Danh sách sinh nhật trong tháng */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-pink-500 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" />
              <path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" />
              <path d="M2 21h20" />
              <path d="M7 8v2" />
              <path d="M12 8v2" />
              <path d="M17 8v2" />
              <path d="M7 4h.01" />
              <path d="M12 4h.01" />
              <path d="M17 4h.01" />
            </svg>
            Sinh nhật trong {monthNames[currentMonth]}
          </h4>

          {birthdaysInMonth.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {birthdaysInMonth.map((member, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4 p-3 rounded-lg bg-white shadow-sm border border-pink-50 hover:shadow-md transition-shadow"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div
                    className={`relative h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-full ${member.color} p-0.5`}
                  >
                    <Avatar className="h-full w-full">
                      <AvatarImage src={member.imageUrl} alt={member.name} loading="lazy" />
                      <AvatarFallback className="bg-pink-100 text-pink-500">{member.avatar}</AvatarFallback>
                    </Avatar>
                    <div className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center">
                      <span className="text-sm">🎂</span>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-medium text-sm sm:text-base text-gray-800">{member.name}</h5>
                    <p className="text-xs sm:text-sm text-pink-500">{member.date}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-auto text-pink-500 hover:text-pink-600 hover:bg-pink-50 p-0 h-8 w-8"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </Button>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="inline-block mb-4">
                <Image
                  src="/cryy.webp"
                  alt="Không có sinh nhật"
                  width={80}
                  height={80}
                  className="mx-auto"
                  loading="lazy"
                />
              </div>
              <p className="text-gray-500">Không có sinh nhật nào trong tháng này</p>
            </div>
          )}
        </div>

        {/* Thêm sinh nhật */}
        <div className="mt-8 text-center">
          <Button className="bg-pink-500 hover:bg-pink-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            Thêm sinh nhật (Update ver 1.xx)
          </Button>
        </div>
      </motion.div>

      {/* Kỷ niệm sinh nhật */}
      <motion.div
        className="mt-8 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100 dark:border-gray-700"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h4 className="text-lg font-semibold text-pink-500 mb-4 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
          Kỷ niệm 
        </h4>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { src: "/12.webp", title: "Loading...", date: "16/02/2024" },
            { src: "/KAnh.png", title: "Loading...", date: "29/11/2023" },
            { src: "/Hải.png", title: "Loading...", date: "23/10/2023" },
            { src: "/HD.webp", title: "Loading...", date: "26/08/2023" },
            { src: "/HM.webp", title: "Hoàng Minh & bánh kem", date: "26/09/2023" },
            { src: "/zxc.webp", title: "Bữa tiệc bất ngờ", date: "14/02/2024" },
            { src: "/TH1.webp", title: "Kỷ niệm đáng nhớ", date: "10/05/2023" },
            { src: "/PT.png", title: "Offline party", date: "18/06/2023" },
          ]
            .slice(0, 4)
            .map((item, index) => (
              <motion.div
                key={index}
                className="relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow transform hover:-translate-y-1"
                whileHover={{ y: -5, scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.title}
                  width={150}
                  height={150}
                  className="w-full h-auto object-cover aspect-square"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity flex flex-col justify-end">
                  <p className="text-white text-sm font-medium px-3 pt-2">{item.title}</p>
                  <p className="text-white/80 text-xs px-3 pb-3">{item.date}</p>
                </div>
              </motion.div>
            ))}
        </div>

        <div className="mt-6 text-center">
          <Button
            variant="outline"
            size="sm"
            className="text-pink-500 border-pink-200 hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-all"
            onClick={() => setShowMemoriesDialog(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 mr-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 11v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8" />
              <path d="M16 3h5v5" />
              <path d="M21 3l-9 9" />
            </svg>
            Xem tất cả kỷ niệm
          </Button>
        </div>
      </motion.div>

      {/* Dialog hiển thị tất cả kỷ niệm */}
      <Dialog open={showMemoriesDialog} onOpenChange={setShowMemoriesDialog}>
        <DialogContent className="sm:max-w-[900px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-pink-500">Tất cả kỷ niệm sinh nhật</DialogTitle>
          </DialogHeader>
          <MemoriesGallery />
        </DialogContent>
      </Dialog>
    </div>
  )
}

