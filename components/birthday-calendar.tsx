"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"

// Danh sách sinh nhật của tất cả thành viên
const memberBirthdays = [
  {
    name: "Bảo Bảo",
    date: "16/2",
    avatar: "BB",
    color: "bg-pink-200",
    imageUrl:
      "zxc.webp",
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
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100 max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative w-32 h-32 flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 animate-pulse"></div>
                <div className="absolute inset-2 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  <Image
                    src={nextBirthday.imageUrl || `/placeholder.svg?height=100&width=100&text=${nextBirthday.avatar}`}
                    alt={nextBirthday.name}
                    width={100}
                    height={100}
                    className="rounded-full object-cover animate-float"
                  />
                </div>
              </div>
              <div className="text-center md:text-left">
                <div className="text-sm text-pink-500 font-medium">Sinh nhật tiếp theo</div>
                <h3 className="text-2xl font-bold text-pink-600 mb-2">{nextBirthday.name}</h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-3">
                  <Badge className="bg-pink-100 text-pink-500 hover:bg-pink-200">{nextBirthday.date}</Badge>
                  <Badge className="bg-purple-100 text-purple-500 hover:bg-purple-200">
                    {daysUntilNextBirthday === 0 ? "Hôm nay" : `Còn ${daysUntilNextBirthday} ngày`}
                  </Badge>
                </div>
                <p className="text-gray-600">Hãy chuẩn bị quà và lời chúc cho ngày đặc biệt này nhé!</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Lịch sinh nhật */}
      <motion.div
        className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {/* Điều hướng tháng */}
        <div className="flex items-center justify-between mb-6">
          <Button variant="outline" size="sm" className="border-pink-200 text-pink-500" onClick={goToPreviousMonth}>
            <ChevronLeftIcon className="h-4 w-4 mr-1" /> Tháng trước
          </Button>
          <h3 className="text-xl font-bold text-pink-500">
            {monthNames[currentMonth]}, {currentYear}
          </h3>
          <Button variant="outline" size="sm" className="border-pink-200 text-pink-500" onClick={goToNextMonth}>
            Tháng sau <ChevronRightIcon className="h-4 w-4 ml-1" />
          </Button>
        </div>

        {/* Lịch */}
        <div className="grid grid-cols-7 gap-2 mb-6 text-center rounded-lg p-4 shadow-sm border border-pink-100 bg-[url('/hi.jpg')] bg-cover bg-center bg-opacity-20 relative">
          <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] rounded-lg"></div>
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
              const birthdayMember = hasBirthday ? getBirthdayMember(day) : null

              return (
                <motion.div
                  key={i}
                  className={`relative rounded-lg p-2 ${
                    isCurrentMonth
                      ? isTodayDate
                        ? "bg-pink-100 text-pink-600 font-bold"
                        : "hover:bg-pink-50"
                      : "text-gray-300"
                  } ${hasBirthday ? "cursor-pointer" : ""}`}
                  whileHover={hasBirthday ? { scale: 1.05 } : {}}
                >
                  {isCurrentMonth && (
                    <>
                      <span>{day}</span>
                      {hasBirthday && (
                        <motion.div
                          className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-pink-500"
                          initial={{ scale: 0.8 }}
                          animate={{ scale: [0.8, 1.2, 0.8] }}
                          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                        />
                      )}
                      {hasBirthday && (
                        <motion.div
                          className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center z-10"
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                        >
                          <span className="text-xs">🎂</span>
                        </motion.div>
                      )}
                    </>
                  )}
                </motion.div>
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
                  initial={{ x: index % 2 === 0 ? -20 : 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className={`relative h-12 w-12 overflow-hidden rounded-full ${member.color} p-0.5`}>
                    <Avatar className="h-full w-full">
                      <AvatarImage src={member.imageUrl} alt={member.name} />
                      <AvatarFallback className="bg-pink-100 text-pink-500">{member.avatar}</AvatarFallback>
                    </Avatar>
                    <motion.div
                      className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center"
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2, delay: index * 0.5 }}
                    >
                      <span className="text-sm">🎂</span>
                    </motion.div>
                  </div>
                  <div>
                    <h5 className="font-medium text-gray-800">{member.name}</h5>
                    <p className="text-sm text-pink-500">{member.date}</p>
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
                      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    </svg>
                  </Button>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="inline-block mb-4">
                <Image
                  src="/placeholder.svg?height=80&width=80&text=😢"
                  alt="Không có sinh nhật"
                  width={80}
                  height={80}
                  className="mx-auto"
                />
              </div>
              <p className="text-gray-500">Không có sinh nhật nào trong tháng này</p>
            </div>
          )}
        </div>

        {/* Thêm sinh nhật */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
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
        </motion.div>
      </motion.div>

      {/* Kỷ niệm sinh nhật */}
      <motion.div
        className="mt-8 bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100"
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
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
          Kỷ niệm sinh nhật
        </h4>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "/12.webp",
            "/placeholder.svg?height=150&width=150&text=🎁",
            "/placeholder.svg?height=150&width=150&text=🍰",
            "/placeholder.svg?height=150&width=150&text=🎊",
            
          ].map((src, index) => (
            <motion.div
              key={index}
              className="relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
            >
              <Image
                src={src || "/placeholder.svg"}
                alt={`Kỷ niệm sinh nhật ${index + 1}`}
                width={150}
                height={150}
                className="w-full h-auto object-cover aspect-square"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                <p className="text-white text-sm p-2">Sinh nhật Bảo Bảo 2024</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 text-center">
          <Button variant="outline" size="sm" className="text-pink-500 border-pink-200">
            Xem thêm kỷ niệm
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

