"use client"

import { useState, useEffect, useMemo } from "react"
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
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { motion } from "framer-motion"
import BirthdayCalendar from "@/components/birthday-calendar"
import { ThemeToggle } from "@/components/theme-toggle"

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const membersPerPage = 8

  // Danh sách thành viên mẫu
  const allMembers = [
    {
      name: "Kiều Anh",
      role: "Chủ nhà",
      avatar: "KA",
      color: "bg-pink-400",
      imageUrl: "KA.webp",
    },

    {
      name: "Nguyễn Hải",
      role: "Thay tôi chăm sóc cô ấy",
      avatar: "NH",
      color: "bg-blue-400",
      imageUrl: "/NH.webp",
    },
    {
      name: "Túc Duyên",
      role: "Thành viên",
      avatar: "HD",
      color: "bg-blue-200",
      imageUrl: "/HD.webp",
    },
    {
      name: "Hoàng Minh",
      role: "Thành viên",
      avatar: "HM",
      color: "bg-gray-200",
      imageUrl: "/HM.webp",
      objectFit: "cover",
    },
    {
      name: "Tịnh Hương",
      role: "Thành viên",
      avatar: "TH",
      color: "bg-white",
      imageUrl: "/TH1.webp",
    },
    {
      name: "Hồng Phúc",
      role: "Vợ iu Tsu",
      avatar: "HP",
      color: "bg-green-300",
      imageUrl: "/HP.webp",
    },
    {
      name: "Khôi Nguyên",
      role: "Thành viên",
      avatar: "KN",
      color: "bg-orange-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🐺",
    },
    {
      name: "Phát Trương",
      role: "Thành viên",
      avatar: "PT",
      color: "bg-indigo-200",
      imageUrl: "/PT.png",
    },
    {
      name: "Vân Khánh",
      role: "Thành viên",
      avatar: "VK",
      color: "bg-cyan-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=💫",
    },
    {
      name: "Lâm Nguyễn",
      role: "Thành viên",
      avatar: "LN",
      color: "bg-sky-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=👼",
    },
    {
      name: "Kiryu Coco",
      role: "Thành viên",
      avatar: "KC",
      color: "bg-orange-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🐉",
    },
    {
      name: "Tsunomaki Watame",
      role: "Thành viên",
      avatar: "TW",
      color: "bg-yellow-100",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🐑",
    },
    {
      name: "Tokoyami Towa",
      role: "Thành viên",
      avatar: "TT",
      color: "bg-purple-300",
      imageUrl: "/placeholder.svg?height=96&width=96&text=😈",
    },
    {
      name: "Himemori Luna",
      role: "Thành viên",
      avatar: "HL",
      color: "bg-pink-100",
      imageUrl: "/placeholder.svg?height=96&width=96&text=👑",
    },
    {
      name: "Yukihana Lamy",
      role: "Thành viên",
      avatar: "YL",
      color: "bg-blue-100",
      imageUrl: "/placeholder.svg?height=96&width=96&text=❄️",
    },
    {
      name: "Bảo Bảo",
      role: "Thành viên",
      avatar: "BB",
      color: "bg-gray-500",
      imageUrl: "/zxc.webp",
    },
  ]

  // Tính toán phân trang
  const totalPages = Math.ceil(allMembers.length / membersPerPage)
  const indexOfLastMember = currentPage * membersPerPage
  const indexOfFirstMember = indexOfLastMember - membersPerPage
  const currentMembers = allMembers.slice(indexOfFirstMember, indexOfLastMember)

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

  // Theo dõi cuộn để thay đổi header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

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
    return Array.from({ length: 10 }).map(() => ({
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: Math.random() * 8 + 6,
      scale: Math.random() * 0.5 + 0.8,
      rotate: Math.random() * 360,
    }))
  }, [])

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

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      {/* Loading Screen */}
      {isLoading ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-r from-pink-100 to-purple-100 dark:from-gray-900 dark:to-gray-800">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <div className="absolute inset-0 rounded-full border-4 border-t-pink-500 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
              <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-purple-400 border-b-transparent border-l-transparent animate-spin animation-delay-150"></div>
              <div className="absolute inset-4 rounded-full border-4 border-t-transparent border-r-transparent border-b-pink-300 border-l-transparent animate-spin animation-delay-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Image src="/12.jpg" alt="Logo" width={32} height={32} className="rounded-full" priority />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-pink-500 animate-pulse">Loading Meow...</h2>
          </div>
        </div>
      ) : (
        <>
          {/* Header */}
          <motion.header
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
              isScrolled ? "bg-white/95 dark:bg-gray-900/95 shadow-sm" : "bg-white/80 dark:bg-gray-900/80"
            } backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-gray-900/60`}
          >
            <div className="container flex h-16 items-center justify-between">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="font-bold text-xl text-pink-500 flex items-center gap-2"
              >
                <Image src="/8276704.jpg" alt="Logo" width={70} height={70} className="rounded-full" priority />
                <span className="font-comic">Meow</span>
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
                    className="text-pink-400 hover:text-pink-600 transition-colors font-medium cursor-pointer dark:text-pink-300 dark:hover:text-pink-400"
                  >
                    {item.name}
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
                  <SheetContent side="right" className="w-[250px] sm:w-[300px] bg-white dark:bg-gray-900">
                    <nav className="flex flex-col gap-4 mt-8">
                      {navItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            scrollToSection(item.id)
                            document
                              .querySelector('[data-state="open"]')
                              ?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }))
                          }}
                          className="text-pink-500 hover:text-pink-600 transition-colors font-medium py-2 text-left text-lg dark:text-pink-300 dark:hover:text-pink-400"
                        >
                          {item.name}
                        </button>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex items-center gap-2"
              >
                <ThemeToggle />
                <Button className="bg-pink-500 hover:bg-pink-600 dark:bg-pink-600 dark:hover:bg-pink-700">
                  <HeartIcon className="mr-2 h-4 w-4" /> Tham gia
                </Button>
              </motion.div>
            </div>
          </motion.header>

          <main className="flex-1">
            {/* Hero Section */}
            <section className="w-full py-12 md:py-24 lg:py-32 bg-[url('/8276765.jpg')] bg-cover bg-center relative">
              <div className="absolute inset-0 bg-pink-500/30 backdrop-blur-[2px] dark:bg-pink-900/50"></div>
              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="flex flex-col items-center space-y-4 text-center"
                >
                  <motion.div variants={slideUp} className="inline-block mb-4">
                    <Badge className="px-4 py-2 text-lg bg-white text-pink-500 rounded-full dark:bg-gray-800 dark:text-pink-300">
                      ✨ Meow ✨
                    </Badge>
                  </motion.div>
                  <motion.h1
                    variants={slideUp}
                    className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-white drop-shadow-md"
                  >
                    Chào mừng đến với{" "}
                    <span className="text-pink-200">
                      <br />
                      Meow
                    </span>
                  </motion.h1>
                  <motion.p variants={slideUp} className="max-w-[700px] text-white md:text-xl drop-shadow-md">
                    Cùng nhau làm mình làm mẩy. !
                  </motion.p>
                  <motion.div variants={slideUp} className="flex flex-col sm:flex-row gap-4 mt-8">
                    <Button
                      size="lg"
                      className="bg-pink-500 hover:bg-pink-600 rounded-full px-8 dark:bg-pink-600 dark:hover:bg-pink-700"
                      onClick={() => scrollToSection("gioi-thieu")}
                    >
                      <HeartIcon className="mr-2 h-5 w-5" /> Tìm hiểu thêm
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-white/80 text-pink-500 hover:bg-white hover:text-pink-600 rounded-full px-8 border-pink-200 dark:bg-gray-800/80 dark:text-pink-300 dark:hover:bg-gray-800 dark:border-pink-800"
                      onClick={() => window.open("https://www.facebook.com/mou.guyn/", "_blank")}
                    >
                      Contact
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Giới thiệu */}
            <section
              id="gioi-thieu"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE] dark:bg-gray-900"
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <div className="inline-block rounded-full bg-pink-100 px-4 py-1 text-sm font-medium text-pink-500 dark:bg-pink-900/50 dark:text-pink-300">
                      Về chúng tôi
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500 dark:text-pink-300">
                      Giới thiệu về nhóm
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                      Nơi tình bạn là tình yêu.
                    </p>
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
                          desc: ".",
                        },
                        {
                          icon: <ShoppingCart className="h-6 w-6 text-pink-500 dark:text-pink-300" />,
                          title: "Bảo Bảo Store",
                          desc: "Mua gì cũng bán ,miễn là có tiền.",
                        },
                        {
                          icon: <MapPinIcon className="h-6 w-6 text-pink-500 dark:text-pink-300" />,
                          title: "Offline meeting 3 miền",
                          desc: "Là điều mà hiện tại và cả tương lai không bao giờ làm được.",
                        },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          className="flex items-center gap-3"
                          initial={{ y: 10, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 dark:bg-pink-900/50">
                            {item.icon}
                          </div>
                          <div className="text-left">
                            <h3 className="font-semibold text-pink-500 dark:text-pink-300">{item.title}</h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                          </div>
                        </motion.div>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <img
                      alt="Hình ảnh nhóm anime"
                      className="aspect-video object-cover rounded-xl shadow-lg"
                      src="/animeow.jpg"
                      loading="lazy"
                    />
                  </motion.div>
                </div>
              </div>
            </section>

            {/* Thành viên */}
            <section
              id="thanh-vien"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE] dark:bg-gray-900"
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500 dark:text-pink-300">
                      Thành viên nhóm
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                      Gặp gỡ các thành viên khó tính(mỗi Bảo Bảo là dễ thương!).
                    </p>
                  </div>
                </motion.div>
                <div className="mx-auto grid max-w-6xl gap-4 sm:gap-6 lg:gap-8 py-12 grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {currentMembers.map((member, index) => (
                    <motion.div
                      key={index}
                      className="group flex flex-col items-center space-y-2 sm:space-y-4 rounded-xl bg-white dark:bg-gray-800 p-3 sm:p-4 shadow-md transition-all hover:shadow-lg hover:-translate-y-1"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <div
                        className={`relative h-20 w-20 sm:h-24 sm:w-24 md:h-28 md:w-28 lg:h-32 lg:w-32 overflow-hidden rounded-full ${member.color} p-1`}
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
                        <div className="absolute inset-0 rounded-full bg-pink-500/0 group-hover:bg-pink-500/10 transition-colors"></div>
                      </div>
                      <div className="space-y-1 text-center">
                        <h3 className="font-semibold text-xs sm:text-sm md:text-base text-pink-500 dark:text-pink-300">
                          {member.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Badge
                          variant="outline"
                          className="bg-pink-50 text-pink-500 border-pink-200 text-xs dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-800"
                        >
                          <HeartIcon className="h-3 w-3 mr-1" /> Kawaii
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Phân trang */}
                <div className="w-full py-8 flex justify-center items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    className="rounded-full border-pink-200 text-pink-500 dark:border-pink-800 dark:text-pink-300"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </Button>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <Button
                      key={i}
                      variant={currentPage === i + 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => paginate(i + 1)}
                      className={
                        currentPage === i + 1
                          ? "bg-pink-500 hover:bg-pink-600 dark:bg-pink-600 dark:hover:bg-pink-700"
                          : "border-pink-200 text-pink-500 dark:border-pink-800 dark:text-pink-300"
                      }
                    >
                      {i + 1}
                    </Button>
                  ))}

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextPage}
                    disabled={currentPage === totalPages}
                    className="rounded-full border-pink-200 text-pink-500 dark:border-pink-800 dark:text-pink-300"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </section>

            {/* Hoạt động */}
            <section
              id="hoat-dong"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE] dark:bg-gray-900"
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500 dark:text-pink-300">
                      Hoạt động của nhóm
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                      Nhóm này lười hoạt động làm gì.
                    </p>
                  </div>
                </motion.div>
                <div className="mx-auto grid max-w-5xl gap-8 py-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      title: "Netflix and chill",
                      date: "00/00/0000",
                      desc: "Netflix thì ít chill thì nhiều.",
                      image: "/12.jpg",
                    },
                    {
                      title: "Anniversary",
                      date: "11/8",
                      desc: "Năm thì có, năm thì không.",
                      image: "/12.jpg",
                    },
                    {
                      title: "Wibu ",
                      date: "1/1 - 31/12",
                      desc: "Hoạt động thường niên.",
                      image: "/12.jpg",
                    },
                  ].map((event, index) => (
                    <motion.div
                      key={index}
                      className="transform transition-transform duration-300 hover:-translate-y-2"
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Card className="overflow-hidden group border-pink-100 hover:border-pink-200 transition-colors h-full dark:border-pink-800 dark:bg-gray-800">
                        <div className="relative">
                          <img
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            className="w-full h-48 object-cover"
                            loading="lazy"
                          />
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-white/80 text-pink-500 hover:bg-white dark:bg-gray-800/80 dark:text-pink-300 dark:hover:bg-gray-800">
                              {event.date}
                            </Badge>
                          </div>
                        </div>
                        <CardHeader>
                          <CardTitle className="text-pink-500 dark:text-pink-300">{event.title}</CardTitle>
                          <CardDescription className="dark:text-gray-400">{event.desc}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-pink-200 text-pink-500 hover:bg-pink-50 dark:border-pink-800 dark:text-pink-300 dark:hover:bg-pink-900/20"
                          >
                            <HeartIcon className="mr-2 h-4 w-4" /> không có gì để xem
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Sinh nhật thành viên */}
            <section id="lien-he" className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE] dark:bg-gray-900">
              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500 dark:text-pink-300">
                      Sinh nhật thành viên
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                      Cùng nhau chúc mừng sinh nhật và tạo những kỷ niệm đáng nhớ!
                    </p>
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
                  href="https://www.facebook.com/mou.guyn/"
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
                  <div
                    key={index}
                    className="transform transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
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
                  </div>
                ))}
              </div>
            </div>
          </footer>
        </>
      )}
      {/* Cánh hoa rơi - hiển thị trên cả mobile và desktop */}
      {!isLoading && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            {petalConfigs.map((config, index) => (
              <img
                key={index}
                src="/petal.png"
                className="absolute w-6 h-6"
                style={{
                  top: "-10%",
                  left: config.left,
                  opacity: 0.5,
                  transform: `scale(${config.scale}) rotate(${config.rotate}deg)`,
                  animation: `fall ${config.duration}s linear ${config.delay}s infinite`,
                  transformOrigin: "center",
                }}
                alt=""
                loading="lazy"
              />
            ))}
          </div>
        </div>
      )}
      <style jsx global>{`
        @keyframes fall {
          0% {
            transform: translateY(-10%) rotate(0deg);
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

