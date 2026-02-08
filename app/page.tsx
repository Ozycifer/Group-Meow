"use client"

import { useState, useEffect, useMemo, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  MapPinIcon,
  UsersIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  MenuIcon,
  ShoppingCart,
  Heart,
  Star,
  Sparkles,
  ArrowRight,
  Calendar,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import BirthdayCalendar from "@/components/birthday-calendar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { FloatingGif } from "@/components/floating-gif"

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")
  const audioRef = useRef(null)

  // Thêm state để kiểm tra thiết bị di động
  const [isMobile, setIsMobile] = useState(false)

  // Thêm state để kiểm soát việc hiển thị thông báo:
  const [showMobileNotice, setShowMobileNotice] = useState(true)

  const membersPerPage = 8
  const allMembers = [
    {
      name: "Kiều Anh",
      role: "Chủ nhà",
      avatar: "KA",
      color: "bg-pink-400",
      imageUrl: "KA.webp",
      facebook: "https://www.facebook.com/vudieukieuanh",
    },
    {
      name: "Nguyễn Hải",
      role: "Thay tôi chăm sóc cô ấy",
      avatar: "NH",
      color: "bg-blue-400",
      imageUrl: "/NH.webp",
      facebook: "https://www.facebook.com/muaxua.con",
    },
    {
      name: "Túc Duyên",
      role: "Thành viên",
      avatar: "HD",
      color: "bg-blue-200",
      imageUrl: "/HD.webp",
      facebook: "https://www.facebook.com/tuc.duyen.0862",
    },
    {
      name: "Hoàng Minh",
      role: "Thành viên",
      avatar: "HM",
      color: "bg-gray-200",
      imageUrl: "/HM.jpg",
      objectFit: "cover",
      facebook: "https://www.facebook.com/profile.php?id=100024131404592",
    },
    {
      name: "Tịnh Hương",
      role: "Thành viên",
      avatar: "TH",
      color: "bg-white",
      imageUrl: "/TH1.webp",
      facebook: "https://www.facebook.com/tinh.huong.689",
    },
    {
      name: "Hồng Phúc",
      role: "Vợ iu Tsu",
      avatar: "HP",
      color: "bg-green-300",
      imageUrl: "/HP.webp",
      facebook: "https://www.facebook.com/lf.phukngu7",
    },
    {
      name: "Khôi Nguyên",
      role: "Thành viên",
      avatar: "KN",
      color: "bg-orange-200",
      imageUrl: "/KN.png",
      facebook: "https://www.facebook.com/nguyen.garion.5",
    },
    {
      name: "Phát Trương",
      role: "Thành viên",
      avatar: "PT",
      color: "bg-indigo-200",
      imageUrl: "/gigigiig.jpg",
      facebook: "https://www.facebook.com/phat.truong.636729",
    },
    {
      name: "Vân Khánh",
      role: "Thành viên",
      avatar: "VK",
      color: "bg-cyan-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=💫",
      facebook: "",
    },
    {
      name: "Lâm Nguyễn",
      role: "Thành viên",
      avatar: "LN",
      color: "bg-sky-200",
      imageUrl: "/LN.jpg",
      facebook: "https://www.facebook.com/lam.ng.88226",
    },

    {
      name: "Bảo Bảo",
      role: "Thành viên",
      avatar: "BB",
      color: "bg-gray-500",
      imageUrl: "/zxc.webp",
      facebook: "https://www.facebook.com/phamdiepgiabao/",
    },
  ]

  // Tính toán phân trang
  const totalPages = Math.ceil(allMembers.length / membersPerPage)
  const indexOfLastMember = currentPage * membersPerPage
  const indexOfFirstMember = indexOfLastMember - membersPerPage
  const currentMembers = allMembers.slice(indexOfFirstMember, indexOfLastMember)

  // Refs cho các section
  const heroRef = useRef(null)
  const introRef = useRef(null)
  const membersRef = useRef(null)
  const activitiesRef = useRef(null)
  const calendarRef = useRef(null)

  // Scroll animation
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 50], [0.8, 1])
  const headerBlur = useTransform(scrollY, [0, 50], [0, 8])

  // Xử lý chuyển trang
  const paginate = (pageNumber) => setCurrentPage(pageNumber)
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1))

  // Xử lý cuộn mượt đến các phần
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      // Tính toán vị trí cuộn với offset cho header
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  // Theo dõi cuộn để thay đổi header và active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }

      // Xác định section hiện tại
      const sections = [
        { id: "hero", ref: heroRef },
        { id: "gioi-thieu", ref: introRef },
        { id: "thanh-vien", ref: membersRef },
        { id: "hoat-dong", ref: activitiesRef },
        { id: "lien-he", ref: calendarRef },
      ]

      const currentPosition = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section.ref.current) {
          const offsetTop = section.ref.current.offsetTop
          if (currentPosition >= offsetTop) {
            setActiveSection(section.id)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Xử lý âm thanh
  useEffect(() => {
    if (audioRef.current) {
      if (soundEnabled) {
        audioRef.current.play().catch((e) => console.log("Audio play failed:", e))
      } else {
        audioRef.current.pause()
      }
    }
  }, [soundEnabled])

  // Danh sách các mục điều hướng
  const navItems = [
    { name: "Giới thiệu", id: "gioi-thieu" },
    { name: "Thành viên", id: "thanh-vien" },
    { name: "Hoạt động", id: "hoat-dong" },
    { name: "Lịch", id: "lien-he" },
  ]

  useEffect(() => {
    // Giả lập thời gian tải trang
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  // Tạo mảng cánh hoa với các thuộc tính ngẫu nhiên
  const petalConfigs = useMemo(() => {
    // Số lượng cánh hoa sẽ phụ thuộc vào thiết bị
    const petalCount = isMobile ? 2 : 8

    return Array.from({ length: petalCount }).map(() => ({
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: isMobile ? Math.random() * 15 + 10 : Math.random() * 8 + 6, // Tăng thời gian trên mobile
      scale: isMobile ? Math.random() * 0.2 + 0.3 : Math.random() * 0.5 + 0.8, // Giảm kích thước trên mobile
      rotate: Math.random() * 360,
    }))
  }, [isMobile])

  // Animations
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  }

  const slideUp = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  // Hiệu ứng hover cho các nút
  const buttonHoverEffect = isMobile
    ? { scale: 1.02, transition: { duration: 0.2 } }
    : { scale: 1.05, transition: { duration: 0.2 } }

  // Hiệu ứng hover cho các card
  const cardHoverEffect = isMobile
    ? { y: -5, scale: 1.01, transition: { duration: 0.3 } }
    : { y: -10, scale: 1.02, transition: { duration: 0.3 } }

  // Thêm useEffect để kiểm tra thiết bị di động
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Thêm useEffect để tối ưu hiệu suất trên thiết bị di động
  useEffect(() => {
    if (isMobile) {
      // Giảm số lượng hiệu ứng animation trên thiết bị di động
      const style = document.createElement("style")
      style.innerHTML = `
      @media (max-width: 768px) {
        .animate-pulse, .animate-bounce, .animate-spin {
          animation-duration: 3s !important;
        }
        .blur-3xl {
          filter: blur(20px) !important;
        }
        .motion-reduce {
          animation: none !important;
          transition: none !important;
        }
      }
    `
      document.head.appendChild(style)

      // Tắt các hiệu ứng không cần thiết
      document.documentElement.classList.add("motion-reduce")

      return () => {
        document.head.removeChild(style)
        document.documentElement.classList.remove("motion-reduce")
      }
    }
  }, [isMobile])

  // Hiển thị thông báo trên thiết bị di động
  useEffect(() => {
    if (isMobile && !isLoading) {
      setShowMobileNotice(true)
      // Tự động ẩn thông báo sau 10 giây
      const timer = setTimeout(() => {
        setShowMobileNotice(false)
      }, 10000)
      return () => clearTimeout(timer)
    }
  }, [isMobile, isLoading])

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      {/* Audio Background */}
      <audio ref={audioRef} src="/musicbackground.mp3" loop className="hidden" />

      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-r from-pink-100 to-purple-100 dark:from-gray-900 dark:to-gray-800"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="absolute inset-0 rounded-full border-4 border-t-pink-500 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-purple-400 border-b-transparent border-l-transparent animate-spin animation-delay-150"></div>
                <div className="absolute inset-4 rounded-full border-4 border-t-transparent border-r-transparent border-b-pink-300 border-l-transparent animate-spin animation-delay-300"></div>
                <div className="absolute inset-6 rounded-full border-4 border-t-pink-200 border-r-transparent border-b-transparent border-l-transparent animate-spin animation-delay-450"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: [0.8, 1.1, 0.9, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Image
                      src="/12.jpg"
                      alt="Logo"
                      width={48}
                      height={48}
                      className="rounded-full shadow-lg"
                      priority
                    />
                  </motion.div>
                </div>
              </div>
              <motion.h2
                className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Loading Meow...
              </motion.h2>
              <motion.div
                className="mt-4 flex justify-center space-x-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-pink-400"
                    animate={{ y: ["0%", "-50%", "0%"] }}
                    transition={{
                      duration: 0.5,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
        {/* Floating GIF Effect */}
          <FloatingGif />
      {!isLoading && (
        <>
          {/* Header */}
          <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            style={{ opacity: headerOpacity, backdropFilter: `blur(${headerBlur}px)` }}
            className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
              isScrolled ? "bg-white/95 dark:bg-gray-900/95 shadow-md" : "bg-white/80 dark:bg-gray-900/80"
            }`}
          >
            <div className="container flex h-16 items-center justify-between">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="font-bold text-xl text-pink-500 flex items-center gap-2"
              >
                <motion.div whileHover={{ rotate: 10, scale: 1.1 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Image
                    src="/8276704.jpg"
                    alt="Logo"
                    width={70}
                    height={70}
                    className="rounded-full shadow-md"
                    priority
                  />
                </motion.div>
                <motion.span
                  className="font-comic bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text"
                  whileHover={{ scale: 1.05 }}
                >
                  Meow
                </motion.span>
              </motion.div>

              {/* Menu desktop */}
              <motion.nav
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="hidden md:flex gap-6"
              >
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    variants={fadeIn}
                    onClick={() => scrollToSection(item.id)}
                    className={`relative px-3 py-1 rounded-full transition-colors ${
                      activeSection === item.id
                        ? "text-white bg-gradient-to-r from-pink-500 to-purple-500 font-medium"
                        : "text-pink-400 hover:text-pink-600 dark:text-pink-300 dark:hover:text-pink-400 font-medium"
                    }`}
                    whileHover={activeSection !== item.id ? { scale: 1.05 } : {}}
                    whileTap={{ scale: 0.98 }}
                  >
                    {item.name}
                    {activeSection === item.id && (
                      <motion.span
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-white"
                        layoutId="activeSection"
                      />
                    )}
                  </motion.button>
                ))}
              </motion.nav>

              {/* Menu mobile */}
              <div className="flex md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-pink-500 dark:text-pink-300">
                      <MenuIcon className="h-6 w-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="right"
                    className="w-[280px] sm:w-[350px] bg-white/95 dark:bg-gray-900/95 backdrop-blur-lg border-pink-200 dark:border-pink-800"
                  >
                    <div className="flex items-center gap-2 mt-4 mb-8">
                      <Image src="/8276704.jpg" alt="Logo" width={50} height={50} className="rounded-full" />
                      <span className="font-bold text-xl bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
                        Meow
                      </span>
                    </div>
                    <nav className="flex flex-col gap-4">
                      {navItems.map((item) => (
                        <motion.button
                          key={item.id}
                          onClick={() => {
                            scrollToSection(item.id)
                            document
                              .querySelector('[data-state="open"]')
                              ?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }))
                          }}
                          className={`flex items-center gap-3 text-left text-lg py-3 px-4 rounded-lg transition-all ${
                            activeSection === item.id
                              ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-500 dark:text-pink-300 font-medium"
                              : "text-gray-600 dark:text-gray-300 hover:text-pink-500 dark:hover:text-pink-300"
                          }`}
                          whileHover={{ x: 5 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {activeSection === item.id && (
                            <motion.div
                              layoutId="activeMobileIndicator"
                              className="w-1.5 h-6 bg-gradient-to-b from-pink-400 to-purple-400 rounded-full absolute left-0"
                            />
                          )}
                          {item.name}
                          {activeSection === item.id && <Sparkles className="h-4 w-4 text-pink-400 ml-auto" />}
                        </motion.button>
                      ))}
                    </nav>

                    <div className="absolute bottom-8 left-0 right-0 px-6">
                      <div className="flex justify-between items-center">
                        <ThemeToggle />
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setSoundEnabled(!soundEnabled)}
                          className="text-pink-500 dark:text-pink-300 hover:bg-pink-100/50 dark:hover:bg-pink-900/30"
                        >
                          {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
                        </Button>
                      </div>
                      <Button
                        className="w-full mt-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-pink-600 text-white"
                        onClick={() => window.open("https://www.facebook.com/yah.bw4o/", "_blank")}
                      >
                        <Heart className="mr-2 h-4 w-4" /> Tham gia ngay
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="hidden md:flex items-center gap-3"
              >
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSoundEnabled(!soundEnabled)}
                        className="text-pink-500 dark:text-pink-300 hover:bg-pink-100/50 dark:hover:bg-pink-900/30 rounded-full"
                      >
                        {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{soundEnabled ? "Tắt nhạc" : "Bật nhạc"}</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>

                <ThemeToggle />

                <motion.div whileHover={buttonHoverEffect} whileTap={{ scale: 0.95 }}>
                  <Button
                    className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-pink-600 text-white shadow-md hover:shadow-lg transition-all group"
                    onClick={() => window.open("https://www.facebook.com/yah.bw4o/", "_blank")}
                  >
                    <HeartIcon className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                    <span className="relative">
                      Tham gia
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
                    </span>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </motion.header>

          <main className="flex-1">
            {/* Hero Section */}
            <section
              id="hero"
              ref={heroRef}
              className="w-full py-12 md:py-24 lg:py-32 bg-[url('/8276765.jpg')] bg-cover bg-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-pink-500/40 backdrop-blur-[2px] dark:bg-pink-900/60"></div>

              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="flex flex-col items-center space-y-4 text-center"
                >
                  <motion.div variants={slideUp} className="inline-block mb-4" whileHover={{ scale: 1.05, rotate: 2 }}>
                    <Badge className="px-4 py-2 text-lg bg-white/90 text-pink-500 rounded-full dark:bg-gray-800/90 dark:text-pink-300 shadow-lg backdrop-blur-sm">
                      ✨ Meow ✨
                    </Badge>
                  </motion.div>
                  <motion.h1
                    variants={slideUp}
                    className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-white drop-shadow-lg"
                  >
                    Chào mừng đến với{" "}
                    <motion.span
                      className="text-pink-200 inline-block"
                      animate={{
                        scale: [1, 1.05, 1],
                        textShadow: [
                          "0 0 5px rgba(255,182,193,0.5)",
                          "0 0 15px rgba(255,182,193,0.8)",
                          "0 0 5px rgba(255,182,193,0.5)",
                        ],
                      }}
                      transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    >
                      Meow
                    </motion.span>
                  </motion.h1>
                  <motion.p
                    variants={slideUp}
                    className="max-w-[700px] text-white md:text-xl drop-shadow-md"
                    className="max-w-[700px] text-white md:text-xl drop-shadow-md"
                  >
                    Cùng nhau làm mình làm mẩy. !
                  </motion.p>
                  <motion.div variants={slideUp} className="flex flex-col sm:flex-row gap-4 mt-8">
                    <motion.div whileHover={buttonHoverEffect} whileTap={{ scale: 0.95 }}>
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-pink-300 to-pink-500 hover:from-pink-400 hover:to-pink-600 rounded-full px-8 text-white shadow-lg hover:shadow-xl transition-all group"
                        onClick={() => scrollToSection("gioi-thieu")}
                      >
                        <HeartIcon className="mr-2 h-5 w-5 group-hover:animate-pulse" />
                        <span className="relative">
                          Tìm hiểu thêm
                          <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform"></span>
                        </span>
                      </Button>
                    </motion.div>
                    <motion.div whileHover={buttonHoverEffect} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="outline"
                        size="lg"
                        className="bg-white/80 text-pink-500 hover:bg-white hover:text-pink-600 rounded-full px-8 border-pink-200 dark:bg-gray-800/80 dark:text-pink-300 dark:hover:bg-gray-800 dark:border-pink-800 shadow-lg hover:shadow-xl transition-all backdrop-blur-sm"
                        onClick={() => window.open("https://www.facebook.com/mou.guyn/", "_blank")}
                      >
                        <span className="relative">
                          Contact
                          <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-pink-500 dark:bg-pink-300 transform scale-x-0 hover:scale-x-100 transition-transform"></span>
                        </span>
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>

              {/* Scroll indicator */}
              <motion.div
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block" // Thêm hidden md:block để ẩn trên mobile
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
              >
                <motion.div
                  className="w-8 h-12 rounded-full border-2 border-white flex items-center justify-center"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                >
                  <motion.div
                    className="w-1.5 h-3 bg-white rounded-full"
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  />
                </motion.div>
              </motion.div>
            </section>

            {/* Giới thiệu */}
            <section
              id="gioi-thieu"
              ref={introRef}
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-pink-50 dark:bg-gray-900 relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-300/10 to-pink-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-purple-300/10 to-purple-500/10 rounded-full blur-3xl"></div>

              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <motion.div
                      className="inline-block rounded-full bg-pink-100 px-4 py-1 text-sm font-medium text-pink-500 dark:bg-pink-900/50 dark:text-pink-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      Về chúng tôi
                    </motion.div>
                    <motion.h2
                      className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-pink-400 to-pink-600 text-transparent bg-clip-text"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      Giới thiệu về nhóm
                    </motion.h2>
                    <motion.p
                      className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      Nơi tình bạn là tình yêu.
                    </motion.p>
                  </div>
                </motion.div>

                <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
                  <motion.div
                    className="flex flex-col justify-center space-y-4"
                    initial={{ x: -30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <ul className="grid gap-6">
                      {[
                        {
                          icon: <UsersIcon className="h-6 w-6 text-pink-500 dark:text-pink-300" />,
                          title: "Cộng đồng thân thiện (đôi khi không)",
                          desc: "tả tả cl.",
                        },
                        {
                          icon: <ShoppingCart className="h-6 w-6 text-pink-500 dark:text-pink-300" />,
                          title: "Bảo Bảo Store",
                          desc: "Mua gì cũng bán, miễn là có tiền.",
                        },
                        {
                          icon: <MapPinIcon className="h-6 w-6 text-pink-500 dark:text-pink-300" />,
                          title: "Offline meeting 3 miền",
                          desc: "Là điều mà hiện tại và cả tương lai không bao giờ làm được.",
                        },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          className="group flex items-start gap-4 rounded-xl p-4 transition-all hover:bg-pink-50 dark:hover:bg-pink-900/20 border border-transparent hover:border-pink-200 dark:hover:border-pink-800"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          whileHover={{ x: 5, boxShadow: "0 4px 20px rgba(236, 72, 153, 0.1)" }}
                        >
                          <motion.div
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-pink-500 dark:text-pink-300 shadow-md group-hover:shadow-lg transition-all"
                            whileHover={{ rotate: 5, scale: 1.1 }}
                          >
                            {item.icon}
                          </motion.div>
                          <div className="text-left">
                            <h3 className="font-semibold text-pink-500 dark:text-pink-300 text-lg group-hover:text-pink-600 dark:group-hover:text-pink-200 transition-colors">
                              {item.title}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                              {item.desc}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </ul>

                    <motion.div
                      className="mt-6"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      whileHover={buttonHoverEffect}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        onClick={() => window.open("https://discord.gg/E3QMBSsM2H", "_blank")}
                        className="bg-gradient-to-r from-pink-300 to-pink-500 hover:from-pink-400 hover:to-pink-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all"
                      >
                        <Heart className="mr-2 h-4 w-4 animate-pulse" /> Tham gia nhóm
                      </Button>
                    </motion.div>
                  </motion.div>

                  <motion.div
                    className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    whileHover={{ scale: 1.03, rotate: 1 }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 rounded-xl"></div>
                    <img
                      alt="Hình ảnh nhóm anime"
                      className="aspect-video object-cover rounded-xl shadow-lg transition-transform duration-500 hover:scale-105"
                      src="/animeow.jpg"
                      loading="lazy"
                    />
                    <motion.div
                      className="absolute bottom-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-lg px-3 py-1 text-sm font-medium text-pink-500 dark:text-pink-300 shadow-md"
                      whileHover={{ scale: 1.1 }}
                    ></motion.div>

                    {/* Decorative elements */}
                    <motion.div
                      className="absolute -top-2 -left-2 w-16 h-16"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.8 }}
                    >
                      <Image
                        src="/petal.webp"
                        alt="Sakura"
                        width={64}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>

                    <motion.div
                      className="absolute -bottom-2 -right-2 w-16 h-16"
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 1 }}
                    >
                      <Image
                        src="/petal.webp"
                        alt="Sakura"
                        width={64}
                        height={64}
                        className="w-full h-full object-contain"
                      />
                    </motion.div>
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Thành viên */}
            <section
              id="thanh-vien"
              ref={membersRef}
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-pink-50 dark:bg-gray-900 relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-300/10 to-pink-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 left-20 w-96 h-96 bg-gradient-to-br from-purple-300/10 to-purple-500/10 rounded-full blur-3xl"></div>

              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <motion.div
                      className="inline-block rounded-full bg-pink-100 px-4 py-1 text-sm font-medium text-pink-500 dark:bg-pink-900/50 dark:text-pink-300"
                      whileHover={{ scale: 1.05 }}
                    >
                      Thành viên
                    </motion.div>
                    <motion.h2
                      className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-pink-400 to-pink-600 text-transparent bg-clip-text"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      Thành viên nhóm
                    </motion.h2>
                    <motion.p
                      className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      Gặp gỡ các thành viên khó tính (mỗi Bảo Bảo là dễ thương!)
                    </motion.p>
                  </div>
                </motion.div>

                <div className="relative mt-8 mb-12">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-pink-200 dark:border-pink-800"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-pink-50 dark:bg-gray-900 px-4 text-sm text-pink-500 dark:text-pink-300 font-medium">
                      Thành viên hiện tại
                    </span>
                  </div>
                </div>

                <div className="mx-auto grid max-w-6xl gap-6 sm:gap-8 py-8 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {currentMembers.map((member, index) => (
                    <motion.div
                      key={index}
                      className="group relative flex flex-col items-center space-y-4 rounded-xl bg-white dark:bg-gray-800 p-4 sm:p-6 shadow-md transition-all hover:shadow-xl hover:-translate-y-2 overflow-hidden"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.01 }}
                    >
                      {/* Background decoration */}
                      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-pink-300/20 to-pink-500/20 rounded-full blur-xl transform group-hover:scale-150 transition-transform duration-500"></div>
                      <div className="absolute -bottom-10 -left-10 w-20 h-20 bg-gradient-to-br from-purple-300/20 to-purple-500/20 rounded-full blur-xl transform group-hover:scale-150 transition-transform duration-500"></div>

                      <motion.div
                        className={`relative h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32 overflow-hidden rounded-full ${member.color} p-1 shadow-lg group-hover:shadow-xl transition-all z-10`}
                        whileHover={{ scale: 1.05, rotate: 5 }}
                      >
                        <Avatar className="h-full w-full">
                          <AvatarImage
                            src={member.imageUrl || `/placeholder.svg?height=96&width=96&text=${member.avatar}`}
                            alt={member.name}
                            loading="lazy"
                          />
                          <AvatarFallback className="bg-pink-100 text-pink-500 dark:bg-pink-900 dark:text-pink-300">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-pink-500/0 to-purple-500/0 group-hover:from-pink-500/10 group-hover:to-purple-500/10 transition-colors"></div>
                      </motion.div>

                      <div className="space-y-2 text-center z-10">
                        <h3 className="font-semibold text-pink-500 dark:text-pink-300 text-lg group-hover:text-pink-600 dark:group-hover:text-pink-200 transition-colors">
                          {member.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                          {member.role}
                        </p>
                      </div>

                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                        <Badge
                          variant="outline"
                          className="bg-pink-50 text-pink-500 border-pink-200 text-xs dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800"
                        >
                          <Heart className="h-3 w-3 mr-1 fill-pink-500 dark:fill-pink-400" /> Kawaii
                        </Badge>
                      </div>

                      {/* Social links - only visible on hover */}
                      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                        <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 rounded-full bg-white/90 text-pink-500 hover:text-pink-600 hover:bg-white dark:bg-gray-800/90 dark:text-pink-300 dark:hover:text-pink-200 dark:hover:bg-gray-700 shadow-md"
                            onClick={() => {
                              window.open(member.facebook, "_blank")
                            }}
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                            </svg>
                          </Button>
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Phân trang */}
                <div className="w-full py-8 flex justify-center items-center gap-2">
                  <motion.div
                    className="flex items-center gap-2 bg-white dark:bg-gray-800 p-2 rounded-xl shadow-md"
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className="rounded-full border-pink-200 text-pink-500 dark:border-pink-800 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-pink-900/20 transform hover:scale-110 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                      >
                        <ChevronLeftIcon className="h-4 w-4" />
                      </Button>
                    </motion.div>

                    {Array.from({ length: totalPages }, (_, i) => (
                      <motion.div key={i} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          variant={currentPage === i + 1 ? "default" : "outline"}
                          size="sm"
                          onClick={() => paginate(i + 1)}
                          className={
                            currentPage === i + 1
                              ? "bg-gradient-to-r from-pink-300 to-pink-500 hover:from-pink-400 hover:to-pink-600 text-white transform hover:scale-105 transition-transform"
                              : "border-pink-200 text-pink-500 dark:border-pink-800 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-pink-900/20 transform hover:scale-105 transition-transform"
                          }
                        >
                          {i + 1}
                        </Button>
                      </motion.div>
                    ))}

                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className="rounded-full border-pink-200 text-pink-500 dark:border-pink-800 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-pink-900/20 transform hover:scale-110 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                      >
                        <ChevronRightIcon className="h-4 w-4" />
                      </Button>
                    </motion.div>
                  </motion.div>
                </div>

                <motion.div
                  className="mt-12 text-center"
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={buttonHoverEffect}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    className="bg-gradient-to-r from-pink-300 to-pink-500 hover:from-pink-400 hover:to-pink-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all"
                    onClick={() => {
                      setCurrentPage(1)
                      const allMembersSection = document.getElementById("thanh-vien")
                      if (allMembersSection) {
                        allMembersSection.scrollIntoView({ behavior: "smooth" })

                        // Hiệu ứng nhấp nháy cho các thẻ thành viên
                        const memberCards = document.querySelectorAll("#thanh-vien .group")
                        memberCards.forEach((card, index) => {
                          setTimeout(() => {
                            card.classList.add("animate-pulse")
                            setTimeout(() => {
                              card.classList.remove("animate-pulse")
                            }, 1000)
                          }, index * 100)
                        })

                        // Hiển thị thông báo
                        alert("Đang hiển thị tất cả thành viên! Hãy cuộn để xem thêm.")
                      }
                    }}
                  >
                    <UsersIcon className="mr-2 h-4 w-4" />
                    <span className="relative">
                      Xem tất cả thành viên
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-white transform scale-x-0 hover:scale-x-100 transition-transform"></span>
                    </span>
                  </Button>
                </motion.div>
              </div>
            </section>

            {/* Hoạt động */}
            <section
              id="hoat-dong"
              ref={activitiesRef}
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-pink-50 dark:bg-gray-900 relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-40 left-20 w-96 h-96 bg-gradient-to-br from-pink-300/10 to-pink-500/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-40 right-20 w-96 h-96 bg-gradient-to-br from-purple-300/10 to-purple-500/10 rounded-full blur-3xl"></div>

              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <motion.h2
                      className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-pink-400 to-pink-600 text-transparent bg-clip-text"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      Hoạt động của nhóm
                    </motion.h2>
                    <motion.p
                      className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      Nhóm này lười hoạt động làm gì.
                    </motion.p>
                  </div>
                </motion.div>
                <div className="mx-auto grid max-w-5xl gap-8 py-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      title: "Netflix and chill",
                      date: "00/00/0000",
                      desc: "Netflix thì ít chill thì nhiều.",
                      image: "/12.jpg",
                      icon: <Calendar className="h-5 w-5" />,
                      color: "from-pink-400 to-pink-600",
                    },
                    {
                      title: "Anniversary",
                      date: "11/8",
                      desc: "Năm thì có, năm thì không.",
                      image: "/12.jpg",
                      icon: <Star className="h-5 w-5" />,
                      color: "from-purple-400 to-purple-600",
                    },
                    {
                      title: "Wibu ",
                      date: "1/1 - 31/12",
                      desc: "Hoạt động thường niên.",
                      image: "/12.jpg",
                      icon: <Sparkles className="h-5 w-5" />,
                      color: "from-blue-400 to-blue-600",
                    },
                  ].map((event, index) => (
                    <motion.div
                      key={index}
                      className="transform transition-transform duration-300 hover:-translate-y-2"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={cardHoverEffect}
                    >
                      <Card className="overflow-hidden group border-pink-100 hover:border-pink-200 transition-colors h-full dark:border-pink-800 dark:bg-gray-800 shadow-md hover:shadow-xl">
                        <div className="relative">
                          <img
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            className="w-full h-48 object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-white/90 text-pink-500 hover:bg-white dark:bg-gray-800/90 dark:text-pink-300 dark:hover:bg-gray-800 shadow-md">
                              {event.date}
                            </Badge>
                          </div>
                          <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Badge
                              className={`bg-gradient-to-r ${event.color} text-white shadow-md flex items-center gap-1`}
                            >
                              {event.icon} {event.title}
                            </Badge>
                          </div>
                        </div>
                        <CardHeader>
                          <CardTitle className="text-pink-500 dark:text-pink-300 group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-purple-500 group-hover:text-transparent group-hover:bg-clip-text transition-all">
                            {event.title}
                          </CardTitle>
                          <CardDescription className="dark:text-gray-400">{event.desc}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-pink-200 text-pink-500 hover:bg-pink-50 dark:border-pink-800 dark:text-pink-300 dark:hover:bg-pink-900/20 group transition-all"
                            >
                              <HeartIcon className="mr-2 h-4 w-4 group-hover:fill-pink-500 dark:group-hover:fill-pink-300 transition-colors" />
                              <span className="relative">
                                không có gì để xem
                                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-pink-500 dark:bg-pink-300 transform scale-x-0 group-hover:scale-x-100 transition-transform"></span>
                              </span>
                            </Button>
                          </motion.div>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                {/* Call to action */}
                <motion.div
                  className="mt-8 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div className="inline-block" whileHover={buttonHoverEffect} whileTap={{ scale: 0.95 }}>
                    <Button
                      className="bg-gradient-to-r from-pink-300 to-pink-500 hover:from-pink-400 hover:to-pink-600 text-white shadow-lg group"
                      size="lg"
                    >
                      <span className="mr-2">Xem thêm hoạt động</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Sinh nhật thành viên */}
            <section
              id="lien-he"
              ref={calendarRef}
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-pink-50 dark:bg-gray-900 relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <motion.div
                  className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-br from-pink-300/10 to-pink-500/10 rounded-full blur-3xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                  }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
                ></motion.div>
                <motion.div
                  className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-purple-300/10 to-purple-500/10 rounded-full blur-3xl"
                  animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.5, 0.3, 0.5],
                  }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
                ></motion.div>
              </div>

              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <motion.h2
                      className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-pink-400 to-pink-600 text-transparent bg-clip-text"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                    >
                      Sinh nhật thành viên
                    </motion.h2>
                    <motion.p
                      className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    >
                      Cùng nhau chúc mừng sinh nhật và tạo những kỷ niệm đáng nhớ!
                    </motion.p>
                  </div>
                </motion.div>

                {/* Component lịch sinh nhật */}
                <BirthdayCalendar />
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="w-full border-t py-6 bg-white dark:bg-gray-900 dark:border-gray-800">
            <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
              <p className="text-center text-sm leading-loose text-gray-500 md:text-left dark:text-gray-400">
                © 2025 Create by .{" "}
                <a
                  href="https://www.facebook.com/phamdiepgiabao/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:underline dark:text-blue-400"
                >
                  {" "}
                  Bảo Bảo
                </a>
              </p>
              <div className="flex gap-4">
                {[
                  {
                    href: "https://www.facebook.com/mou.guyn/",
                    icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
                    label: "Facebook",
                  },
                  {
                    href: "https://www.instagram.com/diep.baobao/",
                    icon: (
                      <>
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </>
                    ),
                    label: "Instagram",
                  },
                  {
                    href: "#",
                    icon: (
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    ),
                    label: "Twitter",
                  },
                ].map((social, index) => (
                  <motion.div
                    key={index}
                    className="transform transition-transform duration-300"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Link
                      href={social.href}
                      className="text-pink-400 hover:text-pink-600 transition-colors dark:text-pink-300 dark:hover:text-pink-400"
                    >
                      <svg
                        className="h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {social.icon}
                      </svg>
                      <span className="sr-only">{social.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </footer>
        </>
      )}

      {/* Cánh hoa rơi - giảm số lượng trên mobile */}
      {!isLoading && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            {petalConfigs.slice(0, isMobile ? 2 : 8).map((config, index) => (
              <motion.img
                key={index}
                src="/petal.png"
                className={`absolute w-6 h-6 ${isMobile ? "mobile-optimize" : ""}`}
                style={{
                  top: "-10%",
                  left: config.left,
                  opacity: 0.7,
                  scale: config.scale,
                  rotate: config.rotate,
                }}
                animate={{
                  y: ["0vh", "100vh"],
                  rotate: [config.rotate, config.rotate + 360],
                  opacity: [0.7, 0.5, 0],
                }}
                transition={{
                  duration: isMobile ? config.duration * 1.5 : config.duration,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: config.delay,
                  ease: "linear",
                }}
                alt=""
                loading="lazy"
              />
            ))}
          </div>
        </div>
      )}

      {/* Sound toggle button for mobile (fixed position) */}
      {!isLoading && (
        <motion.div
          className="fixed bottom-6 left-6 z-40 md:hidden"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button
              variant="default"
              size="icon"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="h-10 w-10 rounded-full bg-white dark:bg-gray-800 text-pink-500 dark:text-pink-300 shadow-lg"
            >
              {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </Button>
          </motion.div>
        </motion.div>
      )}

      {/* Thông báo cho thiết bị di động */}
      {!isLoading && isMobile && showMobileNotice && (
        <motion.div
          className="fixed bottom-20 left-0 right-0 mx-4 z-50"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-pink-200 dark:border-pink-800 p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <Sparkles className="h-10 w-10 text-pink-500 dark:text-pink-300" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100">Thông báo</h3>
                  <div className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    <p>
                      Chế độ hiển thị sẽ đầy đủ và chi tiết hơn khi sử dụng desktop. Trải nghiệm tốt nhất với màn hình
                      lớn!
                    </p>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="ml-4 inline-flex text-gray-400 hover:text-gray-500 dark:hover:text-gray-300"
                onClick={() => setShowMobileNotice(false)}
              >
                <span className="sr-only">Đóng</span>
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

