"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronLeftIcon, ChevronRightIcon, Heart, Calendar, Gift, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { MemoriesGallery } from "./memories-gallery"
import confetti from "canvas-confetti"

// Danh sách sinh nhật của tất cả thành viên
const memberBirthdays = [
  {
    name: "Bảo Bảo",
    date: "16/2",
    avatar: "BB",
    color: "bg-gradient-to-br from-pink-300 to-pink-500",
    imageUrl: "zxc.webp",
  },
  {
    name: "Kiều Anh",
    date: "29/11",
    avatar: "KA",
    color: "bg-gradient-to-br from-blue-300 to-blue-500",
    imageUrl: "/KA.webp",
  },
  {
    name: "Văn Hải",
    date: "23/10",
    avatar: "VH",
    color: "bg-gradient-to-br from-purple-300 to-purple-500",
    imageUrl: "/NH.webp",
  },
  {
    name: "Hoàng Du",
    date: "26/8",
    avatar: "IK",
    color: "bg-gradient-to-br from-yellow-300 to-yellow-500",
    imageUrl: "/HD.webp",
  },
  {
    name: "Hoàng Minh",
    date: "26/9",
    avatar: "HM",
    color: "bg-gradient-to-br from-gray-300 to-gray-500",
    imageUrl: "/HM.webp",
  },
  {
    name: "Tịnh Hương",
    date: "4/7",
    avatar: "TH",
    color: "bg-gradient-to-br from-green-300 to-green-500",
    imageUrl: "/TH1.webp",
  },
  {
    name: "Hồng Phúc",
    date: "27/7",
    avatar: "HP",
    color: "bg-gradient-to-br from-red-300 to-red-500",
    imageUrl: "/HP.webp",
  },
  {
    name: "Khôi Nguyên",
    date: "24/6",
    avatar: "KN",
    color: "bg-gradient-to-br from-orange-300 to-orange-500",
    imageUrl: "/KN.png",
  },
  {
    name: "Lâm Nguyễn",
    date: "5/8",
    avatar: "LN",
    color: "bg-gradient-to-br from-cyan-300 to-cyan-500",
    imageUrl: "/LN.jpg",
  },
  {
    name: "Phát Trương",
    date: "21/1",
    avatar: "PT",
    color: "bg-gradient-to-br from-indigo-300 to-indigo-500",
    imageUrl: "/PT.png",
  },
]

// Danh sách kỷ niệm sinh nhật - đảm bảo ID khớp với memories-gallery.tsx
const birthdayMemories = [
  {
    id: 1,
    src: "/12.webp",
    title: "Sinh nhật Bảo Bảo 2024",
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

// Hiệu ứng confetti
const triggerConfetti = () => {
  const isMobile = typeof window !== "undefined" && window.innerWidth <= 768
  const end = Date.now() + (isMobile ? 500 : 1000)
  const particleCount = isMobile ? 2 : 5 // Giảm số lượng hạt trên mobile
  const colors = ["#ff77e1", "#ff77ff", "#a177ff", "#77b5ff", "#77ffff"]
  ;(function frame() {
    confetti({
      particleCount: particleCount,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: colors,
    })

    confetti({
      particleCount: particleCount,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: colors,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  })()
}

export default function BirthdayCalendar() {
  // Lấy ngày hiện tại
  const today = new Date()
  const todayString = `${today.getDate()}/${today.getMonth() + 1}`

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

  // State để quản lý hiệu ứng
  const [showSparkles, setShowSparkles] = useState(false)

  // Thêm state để kiểm tra thiết bị mobile
  const [isMobile, setIsMobile] = useState(false)

  // State để theo dõi sinh nhật hôm nay
  const [todayBirthdays, setTodayBirthdays] = useState([])
  const [showBirthdayBanner, setShowBirthdayBanner] = useState(false)
  const [birthdayCountdown, setBirthdayCountdown] = useState("")

  // Thêm vào sau các state hiện có
  const [likedMemories, setLikedMemories] = useState(() => {
    // Kiểm tra xem có đang ở môi trường client không
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("likedMemories")
      return saved ? JSON.parse(saved) : {}
    }
    return {}
  })

  // Sử dụng useEffect để xác định thiết bị
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth <= 768) // Điều chỉnh giá trị 768px theo breakpoint của bạn
    }
  }, [])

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

    // Kiểm tra sinh nhật hôm nay
    checkTodayBirthdays()
  }, [currentMonth, currentYear])

  // Thêm useEffect để đồng bộ với localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("likedMemories")
      if (saved) {
        setLikedMemories(JSON.parse(saved))
      }
    }
  }, [])

  // Hiệu ứng sparkles
  useEffect(() => {
    let interval
    if (nextBirthday && !isMobile) {
      interval = setInterval(() => {
        setShowSparkles((prev) => !prev)
      }, 2000)
    }
    return () => clearInterval(interval)
  }, [nextBirthday, isMobile])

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

  // Kiểm tra sinh nhật hôm nay
  const checkTodayBirthdays = () => {
    const today = new Date()
    const currentDay = today.getDate()
    const currentMonth = today.getMonth() + 1

    const birthdaysToday = memberBirthdays.filter((member) => {
      const [day, month] = member.date.split("/").map(Number)
      return day === currentDay && month === currentMonth
    })

    setTodayBirthdays(birthdaysToday)
    setShowBirthdayBanner(birthdaysToday.length > 0)

    // Nếu có sinh nhật hôm nay, tạo countdown đến cuối ngày
    if (birthdaysToday.length > 0) {
      const updateCountdown = () => {
        const now = new Date()
        const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59)
        const timeLeft = endOfDay.getTime() - now.getTime()

        if (timeLeft > 0) {
          const hours = Math.floor(timeLeft / (1000 * 60 * 60))
          const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60))
          const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000)
          setBirthdayCountdown(`${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`)
        } else {
          setBirthdayCountdown("")
          setShowBirthdayBanner(false)
        }
      }

      updateCountdown()
      const countdownInterval = setInterval(updateCountdown, 1000)
      return () => clearInterval(countdownInterval)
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

  // Thêm vào sau các hàm hiện có
  const handleLike = (memoryId) => {
    const newLikedMemories = {
      ...likedMemories,
      [memoryId]: !likedMemories[memoryId],
    }
    setLikedMemories(newLikedMemories)
    localStorage.setItem("likedMemories", JSON.stringify(newLikedMemories))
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
          className="relative"
        >
          <div className="bg-gradient-to-r from-blue-100/90 to-indigo-100/90 dark:from-blue-900/40 dark:to-indigo-900/40 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-200 dark:border-blue-800 max-w-3xl mx-auto overflow-hidden">
            {/* Hiệu ứng nền */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-blue-300/20 to-blue-500/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-indigo-300/20 to-indigo-500/20 rounded-full blur-xl"></div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
              <div className="relative w-24 h-24 md:w-36 md:h-36 flex-shrink-0">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-purple-400 animate-pulse"></div>
                <div className="absolute inset-1 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                  <Image
                    src={nextBirthday.imageUrl || `/placeholder.svg?height=100&width=100&text=${nextBirthday.avatar}`}
                    alt={nextBirthday.name}
                    width={100}
                    height={100}
                    className="rounded-full object-cover w-full h-full"
                    loading="lazy"
                  />
                </div>

                {/* Hiệu ứng sparkles - giảm trên mobile */}
                <AnimatePresence>
                  {showSparkles && !isMobile && (
                    <>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute -top-2 -right-2 text-yellow-400"
                      >
                        <Sparkles className="h-6 w-6" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="absolute -bottom-2 -left-2 text-pink-400"
                      >
                        <Sparkles className="h-6 w-6" />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ duration: 0.3, delay: 0.2 }}
                        className="absolute -top-2 -left-2 text-purple-400"
                      >
                        <Sparkles className="h-6 w-6" />
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <div className="text-center md:text-left">
                <div className="text-sm font-medium bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
                  Sinh nhật tiếp theo
                </div>
                <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text mb-2">
                  {nextBirthday.name}
                </h3>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-3">
                  <Badge className="bg-gradient-to-r from-blue-100 to-blue-200 text-blue-600 hover:from-blue-200 hover:to-blue-300 dark:from-blue-900 dark:to-blue-800 dark:text-blue-300 flex items-center gap-1 px-3 py-1 text-sm">
                    <Calendar className="h-3.5 w-3.5" /> {nextBirthday.date}
                  </Badge>
                  <Badge className="bg-gradient-to-r from-purple-100 to-purple-200 text-purple-600 hover:from-purple-200 hover:to-purple-300 dark:from-purple-900 dark:to-purple-800 dark:text-purple-300 flex items-center gap-1 px-3 py-1 text-sm">
                    <Gift className="h-3.5 w-3.5" />{" "}
                    {daysUntilNextBirthday === 0 ? "Hôm nay" : `Còn ${daysUntilNextBirthday} ngày`}
                  </Badge>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                  Hãy chuẩn bị quà và lời chúc cho ngày đặc biệt này nhé! 🎉
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-pink-500 hover:text-pink-600 dark:text-pink-400 dark:hover:text-pink-300"
                  onClick={triggerConfetti}
                >
                  <Heart className="h-4 w-4" /> Gửi lời chúc
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Banner sinh nhật hôm nay */}
      {showBirthdayBanner && todayBirthdays.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="relative mb-8"
        >
          <div className="bg-gradient-to-r from-pink-100/95 to-purple-100/95 dark:from-pink-900/50 dark:to-purple-900/50 backdrop-blur-sm rounded-xl p-6 shadow-xl border-2 border-pink-300 dark:border-pink-700 max-w-4xl mx-auto overflow-hidden relative">
            {/* Hiệu ứng nền động */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-pink-300/30 to-purple-400/30 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-300/30 to-pink-400/30 rounded-full blur-xl animate-pulse animation-delay-300"></div>
            </div>

            <div className="relative z-10">
              <div className="text-center mb-4">
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                  className="text-6xl mb-2"
                >
                  🎉
                </motion.div>
                <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 text-transparent bg-clip-text">
                  🎂 CHÚC MỪNG SINH NHẬT! 🎂
                </h2>
                <p className="text-pink-700 dark:text-pink-300 font-medium mt-2">
                  Hôm nay là ngày đặc biệt của
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mb-4">
                {todayBirthdays.map((member, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.2,
                      type: "spring",
                      bounce: 0.5,
                    }}
                    className="flex items-center gap-3 bg-white/80 dark:bg-gray-800/80 rounded-full px-4 py-3 shadow-lg border border-pink-200 dark:border-pink-800"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-3 border-pink-400 dark:border-pink-600">
                        <Image
                          src={member.imageUrl || `/placeholder.svg?height=64&width=64&text=${member.avatar}`}
                          alt={member.name}
                          width={64}
                          height={64}
                          className="object-cover"
                          loading="lazy"
                        />
                      </div>
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        className="absolute -top-2 -right-2 text-2xl"
                      >
                        🌷
                      </motion.div>
                    </div>
                    <div className="text-center">
                      <h3 className="font-bold text-lg text-pink-700 dark:text-pink-300">{member.name}</h3>
                      <p className="text-sm text-pink-600 dark:text-pink-400">{member.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {birthdayCountdown && (
                <div className="text-center">
                  <p className="text-pink-700 dark:text-pink-300 font-medium mb-2">
                    Thời gian còn lại của ngày sinh nhật:
                  </p>
                  <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg px-4 py-2 inline-block">
                    <span className="text-2xl font-bold text-pink-600 dark:text-pink-400 font-mono">
                      {birthdayCountdown}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Lịch sinh nhật */}
      <motion.div
        className="bg-gradient-to-br from-white/90 to-pink-50/90 dark:from-gray-800/90 dark:to-gray-900/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-200 dark:border-blue-800 relative overflow-hidden"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {/* Hiệu ứng nền */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-300/10 to-blue-500/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-indigo-300/10 to-indigo-500/10 rounded-full blur-xl"></div>
        </div>

        {/* Điều hướng tháng */}
        <div className="flex items-center justify-between mb-6 relative z-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="sm"
              className="border-blue-200 text-pink-500 hover:bg-pink-100/50 dark:border-pink-800 dark:text-pink-400 dark:hover:bg-pink-900/30 font-medium bg-transparent"
              onClick={goToPreviousMonth}
            >
              <ChevronLeftIcon className="h-4 w-4 mr-1" /> Tháng trước
            </Button>
          </motion.div>

          <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
            {monthNames[currentMonth]}, {currentYear}
          </h3>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="sm"
              className="border-blue-200 text-pink-500 hover:bg-pink-100/50 dark:border-pink-800 dark:text-pink-400 dark:hover:bg-pink-900/30 font-medium bg-transparent"
              onClick={goToNextMonth}
            >
              Tháng sau <ChevronRightIcon className="h-4 w-4 ml-1" />
            </Button>
          </motion.div>
        </div>

        {/* Lịch */}
        <div className="grid grid-cols-7 gap-2 mb-6 text-center rounded-xl p-4 shadow-md border border-pink-200 dark:border-pink-800 bg-[url('/hi.jpg')] bg-cover bg-center bg-opacity-20 relative">
          <div className="absolute inset-0 bg-white/40 dark:bg-gray-800/90 backdrop-blur-[2px] rounded-xl"></div>
          <div className="relative z-10 col-span-7 grid grid-cols-7">
            {/* Tên các ngày trong tuần */}
            {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day, i) => (
              <div key={i} className="text-sm font-medium text-gray-500 dark:text-gray-400 py-2">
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
                <motion.div
                  key={i}
                  whileHover={isCurrentMonth ? { scale: 1.1, y: -2 } : {}}
                  className={`relative rounded-lg p-2 ${
                    isCurrentMonth
                      ? isTodayDate
                        ? "bg-gradient-to-br from-pink-200 to-pink-300 text-pink-700 font-bold dark:from-pink-800 dark:to-pink-700 dark:text-pink-100"
                        : hasBirthday
                          ? "hover:bg-pink-100/70 dark:hover:bg-pink-900/30"
                          : "hover:bg-gray-100/70 dark:hover:bg-gray-700/30"
                      : "text-gray-300 dark:text-gray-600"
                  } ${hasBirthday ? "cursor-pointer" : ""} transition-colors duration-200`}
                >
                  {isCurrentMonth && (
                    <>
                      <span>{day}</span>
                      {hasBirthday && (
                        <div className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 animate-pulse"></div>
                      )}
                      {hasBirthday && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center z-10 animate-bounce">
                          <span className="text-xs">🎂</span>
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Danh sách sinh nhật trong tháng */}
        <div className="space-y-4 relative z-10">
          <h4 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-2 text-pink-500"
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
                  className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-gray-800 shadow-md border border-pink-100 dark:border-pink-800 hover:shadow-lg transition-all"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div
                    className={`relative h-12 w-12 sm:h-14 sm:w-14 overflow-hidden rounded-full ${member.color} p-0.5 shadow-md`}
                  >
                    <Avatar className="h-full w-full">
                      <AvatarImage src={member.imageUrl || "/placeholder.svg"} alt={member.name} loading="lazy" />
                      <AvatarFallback className="bg-pink-100 text-pink-500 dark:bg-pink-900 dark:text-pink-300">
                        {member.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center animate-bounce">
                      <span className="text-sm">🎂</span>
                    </div>
                  </div>
                  <div>
                    <h5 className="font-bold text-sm sm:text-base text-gray-800 dark:text-gray-200">{member.name}</h5>
                    <p className="text-xs sm:text-sm bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text font-medium">
                      {member.date}
                    </p>
                  </div>
                  <motion.div className="ml-auto" whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-pink-500 hover:text-pink-600 hover:bg-pink-50 dark:text-pink-400 dark:hover:text-pink-300 dark:hover:bg-pink-900/20 p-0 h-8 w-8 rounded-full"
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
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <motion.div
                className="inline-block mb-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Image
                  src="/cryy.webp"
                  alt="Không có sinh nhật"
                  width={100}
                  height={100}
                  className="mx-auto drop-shadow-md"
                  loading="lazy"
                />
              </motion.div>
              <p className="text-gray-500 dark:text-gray-400 italic">Không có sinh nhật nào trong tháng này</p>
            </div>
          )}
        </div>

        {/* Thêm sinh nhật */}
        <div className="mt-8 text-center relative z-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white shadow-md hover:shadow-lg transition-all font-medium px-6">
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
        </div>
      </motion.div>

      {/* Kỷ niệm sinh nhật */}
      <motion.div
        className="mt-8 bg-gradient-to-br from-white/90 to-pink-50/90 dark:from-gray-800/90 dark:to-gray-900/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-200 dark:border-blue-800 relative overflow-hidden"
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* Hiệu ứng nền */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-blue-300/10 to-blue-500/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-300/10 to-indigo-500/10 rounded-full blur-xl"></div>
        </div>

        <h4 className="text-lg font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text mb-4 flex items-center relative z-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 mr-2 text-pink-500"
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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
          {birthdayMemories.slice(0, 4).map((item) => (
            <motion.div
              key={item.id}
              className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (item.id - 1) * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.title}
                width={200}
                height={200}
                className="w-full h-auto object-cover aspect-square"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                <p className="text-white text-sm font-bold">{item.title}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className="text-white/90 text-xs">{item.date}</p>
                  <div className="flex items-center gap-1">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      className={`${likedMemories[item.id] ? "text-pink-500" : "text-pink-300 hover:text-pink-200"}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleLike(item.id)
                      }}
                    >
                      <Heart className={`h-4 w-4 ${likedMemories[item.id] ? "fill-pink-500" : ""}`} />
                    </motion.div>
                    <span className="text-white/90 text-xs">
                      {likedMemories[item.id] ? item.likes + 1 : item.likes}
                    </span>
                  </div>
                </div>
              </div>

              {/* Ribbon */}
              <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold py-1 px-3 rounded-bl-lg shadow-md">
                NEW
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center relative z-10">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              size="sm"
              className="text-pink-500 border-blue-200 hover:bg-pink-100/50 dark:border-pink-800 dark:text-pink-400 dark:hover:bg-pink-900/30 font-medium px-5 py-2 shadow-sm hover:shadow-md transition-all bg-transparent"
              onClick={() => {
                setShowMemoriesDialog(true)
              }}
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
          </motion.div>
        </div>
      </motion.div>

      {/* Dialog hiển thị tất cả kỷ niệm */}
      <Dialog open={showMemoriesDialog} onOpenChange={setShowMemoriesDialog}>
        <DialogContent className="sm:max-w-[900px] max-h-[80vh] overflow-y-auto bg-gradient-to-br from-white to-pink-50 dark:from-gray-900 dark:to-gray-800 border-pink-200 dark:border-pink-800">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
              Tất cả kỷ niệm sinh nhật
            </DialogTitle>
          </DialogHeader>
          <MemoriesGallery />
        </DialogContent>
      </Dialog>
    </div>
  )
}
