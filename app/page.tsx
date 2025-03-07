"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  CalendarIcon,
  MapPinIcon,
  UsersIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  StarIcon,
  MenuIcon,
  ShoppingCart,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { motion } from "framer-motion"

export default function Home() {
  const [currentPage, setCurrentPage] = useState(1)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const membersPerPage = 8

  // Danh sách thành viên mẫu
  const allMembers = [
    {
      name: "Bảo Bảo",
      role: "Leader",
      avatar: "BB",
      color: "bg-pink-200",
      imageUrl:
        "12.jpg",
    },
    {
      name: "Kiều Anh",
      role: "Vô hại",
      avatar: "KA",
      color: "bg-blue-200",
      imageUrl: "/KAnh.png",
    },
    {
      name: "Văn Hải",
      role: "Bố của vô hại",
      avatar: "VH",
      color: "bg-purple-200",
      imageUrl: "/Hải.png",
    },
    {
      name: "Inugami Korone",
      role: "Thành viên",
      avatar: "IK",
      color: "bg-yellow-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🐶",
    },
    {
      name: "Nekomata Okayu",
      role: "Thành viên",
      avatar: "NO",
      color: "bg-gray-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🐱",
    },
    {
      name: "Shirakami Fubuki",
      role: "Thành viên",
      avatar: "SF",
      color: "bg-white",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🦊",
    },
    {
      name: "Nakiri Ayame",
      role: "Thành viên",
      avatar: "NA",
      color: "bg-red-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=👹",
    },
    {
      name: "Ookami Mio",
      role: "Thành viên",
      avatar: "OM",
      color: "bg-orange-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=🐺",
    },
    {
      name: "Tokino Sora",
      role: "Thành viên",
      avatar: "TS",
      color: "bg-indigo-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=☀️",
    },
    {
      name: "Hoshimachi Suisei",
      role: "Thành viên",
      avatar: "HS",
      color: "bg-cyan-200",
      imageUrl: "/placeholder.svg?height=96&width=96&text=💫",
    },
    {
      name: "Amane Kanata",
      role: "Thành viên",
      avatar: "AK",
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

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Danh sách các mục điều hướng
  const navItems = [
    { name: "Giới thiệu", id: "gioi-thieu" },
    { name: "Thành viên", id: "thanh-vien" },
    { name: "Hoạt động", id: "hoat-dong" },
    { name: "Liên hệ", id: "lien-he" },
  ]

  useEffect(() => {
    // Giả lập thời gian tải trang
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6 } },
  }

  const slideUp = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50">
      {" "}
      {/* Changed background color here */}
      {/* Loading Screen */}
      {isLoading ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-r from-pink-100 to-purple-100">
          <div className="text-center">
            <div className="relative w-24 h-24 mx-auto mb-4">
              <div className="absolute inset-0 rounded-full border-4 border-t-pink-500 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
              <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-purple-400 border-b-transparent border-l-transparent animate-spin animation-delay-150"></div>
              <div className="absolute inset-4 rounded-full border-4 border-t-transparent border-r-transparent border-b-pink-300 border-l-transparent animate-spin animation-delay-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">

                <Image
                  src="/12.jpg"
                  alt="Logo"
                  width={32}
                  height={32}
                  className="rounded-full"
                />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-pink-500 animate-pulse">Loading Meow...</h2>
          </div>
        </div>
      ) : (
        <>
          {/* Header */}
          <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${isScrolled ? "bg-white/95 shadow-sm" : "bg-white/80"} backdrop-blur supports-[backdrop-filter]:bg-white/60`}
          >
            <div className="container flex h-16 items-center justify-between">
              <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="font-bold text-xl text-pink-500 flex items-center gap-2"
              >
                
                <Image
                  src="/8276704.jpg"
                  alt="Logo"
                  width={70}
                  height={70}
                  className="rounded-full"
                />
                <span className="font-comic">Meow</span>
              </motion.div>

              {/* Menu desktop */}
              <motion.nav
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="hidden md:flex gap-6"
              >
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    variants={fadeIn}
                    onClick={() => scrollToSection(item.id)}
                    className="text-pink-400 hover:text-pink-600 transition-colors font-medium cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.name}
                  </motion.button>
                ))}
              </motion.nav>

              {/* Menu mobile */}
              <div className="flex md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-pink-500">
                      <MenuIcon className="h-6 w-6" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-[250px] sm:w-[300px] bg-white">
                    <nav className="flex flex-col gap-4 mt-8">
                      {navItems.map((item, index) => (
                        <motion.button
                          key={item.id}
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          onClick={() => {
                            scrollToSection(item.id)
                            document
                              .querySelector('[data-state="open"]')
                              ?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }))
                          }}
                          className="text-pink-500 hover:text-pink-600 transition-colors font-medium py-2 text-left text-lg"
                        >
                          {item.name}
                        </motion.button>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>

              <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Button className="bg-pink-500 hover:bg-pink-600">
                  <HeartIcon className="mr-2 h-4 w-4" /> Tham gia
                </Button>
              </motion.div>
            </div>
          </motion.header>

          <main className="flex-1">
            {/* Hero Section */}
            <motion.section
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="w-full py-12 md:py-24 lg:py-32 bg-[url('/8276765.jpg')] bg-cover bg-center relative" // Using Option 1 here.  You can change this line to use Option 2 or 3.
            >
              <div className="absolute inset-0 bg-pink-500/30 backdrop-blur-[2px]"></div>
              <div className="container px-4 md:px-6 relative">
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={staggerContainer}
                  className="flex flex-col items-center space-y-4 text-center"
                >
                  <motion.div
                    variants={slideUp}
                    className="inline-block mb-4"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
                  >
                    <Badge className="px-4 py-2 text-lg bg-white text-pink-500 rounded-full">✨ Meow ✨</Badge>
                  </motion.div>
                  <motion.h1
                    variants={slideUp}
                    className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl text-white drop-shadow-md"
                  >
                    Chào mừng đến với <span className="text-pink-200"><br />Meow</span>
                  </motion.h1>
                  <motion.p variants={slideUp} className="max-w-[700px] text-white md:text-xl drop-shadow-md">
                    Cùng nhau làm mình làm mẩy. !
                  </motion.p>
                  <motion.div variants={slideUp} className="flex flex-col sm:flex-row gap-4 mt-8">
                    <Button
                      size="lg"
                      className="bg-pink-500 hover:bg-pink-600 rounded-full px-8"
                      onClick={() => scrollToSection("gioi-thieu")}
                    >
                      <StarIcon className="mr-2 h-5 w-5" /> Tìm hiểu thêm
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-white/80 text-pink-500 hover:bg-white hover:text-pink-600 rounded-full px-8 border-pink-200"
                      onClick={() => scrollToSection("lien-he")}
                    >
                      Liên hệ
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </motion.section>

            {/* Giới thiệu */}
            <motion.section
              id="gioi-thieu"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE]"

              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn}
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                  variants={slideUp}
                >
                  <div className="space-y-2">
                    <div className="inline-block rounded-full bg-pink-100 px-4 py-1 text-sm font-medium text-pink-500">
                      Về chúng tôi
                    </div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500">
                      Giới thiệu về nhóm
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                      Nơi tình bạn là tình yêu.
                    </p>
                  </div>
                </motion.div>
                <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
                  <motion.div
                    className="flex flex-col justify-center space-y-4"
                    initial={{ x: -50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <ul className="grid gap-6">
                      {[
                        {
                          icon: <UsersIcon className="h-6 w-6 text-pink-500" />,
                          title: "Cộng đồng thân thiện (đôi khi không)",
                          desc: ".",
                        },
                        {
                          icon: <ShoppingCart className="h-6 w-6 text-pink-500" />,
                          title: "Bảo Bảo Store",
                          desc: "Mua gì cũng bán ,miễn là có tiền.",
                        },
                        {
                          icon: <MapPinIcon className="h-6 w-6 text-pink-500" />,
                          title: "Offline meeting 3 miền",
                          desc: "Là điều mà hiện tại và cả tương lai không bao giờ làm được.",
                        },
                      ].map((item, index) => (
                        <motion.li
                          key={index}
                          className="flex items-center gap-3"
                          initial={{ y: 20, opacity: 0 }}
                          whileInView={{ y: 0, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                            {item.icon}
                          </div>
                          <div className="text-left">
                            <h3 className="font-semibold text-pink-500">{item.title}</h3>
                            <p className="text-sm text-gray-500">{item.desc}</p>
                          </div>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                  <motion.div
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                    initial={{ x: 50, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <img
                      alt="Hình ảnh nhóm anime"
                      className="aspect-video object-cover rounded-xl shadow-lg"
                      src="/animeow.jpg"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.section>

            {/* Thành viên */}
            <motion.section
              id="thanh-vien"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE]"

              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn}
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                  variants={slideUp}
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500">Thành viên nhóm</h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                      Lorem isprum.
                    </p>
                  </div>
                </motion.div>
                <div className="mx-auto grid max-w-6xl gap-8 py-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {currentMembers.map((member, index) => (
                    <motion.div
                      key={index}
                      className="group flex flex-col items-center space-y-4 rounded-xl bg-white p-4 shadow-md transition-all hover:shadow-lg hover:-translate-y-1"
                      initial={{ y: 50, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      whileHover={{ y: -8 }}
                    >
                      <motion.div
                        className={`relative h-24 w-24 overflow-hidden rounded-full ${member.color} p-1`}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <Avatar className="h-full w-full">
                          <AvatarImage
                            src={member.imageUrl || `/placeholder.svg?height=96&width=96&text=${member.avatar}`}
                            alt={member.name}
                          />
                          <AvatarFallback className="bg-pink-100 text-pink-500">{member.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="absolute inset-0 rounded-full bg-pink-500/0 group-hover:bg-pink-500/10 transition-colors"></div>
                      </motion.div>
                      <div className="space-y-1 text-center">
                        <h3 className="font-semibold text-pink-500">{member.name}</h3>
                        <p className="text-sm text-gray-500">{member.role}</p>
                      </div>
                      <motion.div
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        initial={{ scale: 0.8 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge variant="outline" className="bg-pink-50 text-pink-500 border-pink-200">
                          <HeartIcon className="h-3 w-3 mr-1" /> Kawaii
                        </Badge>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                {/* Phân trang */}
                <motion.div
                  className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[url('')] bg-cover bg-fixed bg-center relative flex justify-center items-center gap-2"

                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevPage}
                    disabled={currentPage === 1}
                    className="rounded-full border-pink-200 text-pink-500"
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
                        currentPage === i + 1 ? "bg-pink-500 hover:bg-pink-600" : "border-pink-200 text-pink-500"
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
                    className="rounded-full border-pink-200 text-pink-500"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </Button>
                </motion.div>
              </div>
            </motion.section>

            {/* Hoạt động */}
            <motion.section
              id="hoat-dong"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE]"

              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn}
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                  variants={slideUp}
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500">
                      Hoạt động của nhóm
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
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
                      title: "từ từ update",
                      date: "00/00/0000",
                      desc: "từ từ update.",
                      image: "/12.jpg",
                    },
                    {
                      title: "từ từ update",
                      date: "00/00/0000",
                      desc: "từ từ update.",
                      image: "/12.jpg",
                    },
                  ].map((event, index) => (
                    <motion.div
                      key={index}
                      initial={{ y: 50, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ y: -10 }}
                    >
                      <Card className="overflow-hidden group border-pink-100 hover:border-pink-200 transition-colors h-full">
                        <div className="relative">
                          <motion.img
                            src={event.image || "/placeholder.svg"}
                            alt={event.title}
                            className="w-full h-48 object-cover"
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                          />
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-white/80 text-pink-500 hover:bg-white">{event.date}</Badge>
                          </div>
                        </div>
                        <CardHeader>
                          <CardTitle className="text-pink-500">{event.title}</CardTitle>
                          <CardDescription>{event.desc}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-pink-200 text-pink-500 hover:bg-pink-50"
                          >
                            <HeartIcon className="mr-2 h-4 w-4" /> không có gì để xem
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* FAQ & Đăng ký */}
            <motion.section
              id="lien-he"
              className="w-full py-12 md:py-24 lg:py-32 scroll-mt-20 bg-[#FDEDEE]"

              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn}
            >
              <div className="container px-4 md:px-6">
                <motion.div
                  className="flex flex-col items-center justify-center space-y-4 text-center"
                  variants={slideUp}
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-pink-500">
                     UPDATE
                    </h2>
                    <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                      Đang trong tình trạng update
                    </p>
                  </div>
                </motion.div>

                <div className="mx-auto max-w-5xl py-12">
                  {/* FAQ Accordion */}
                  <div className="grid gap-4 md:gap-8">
                    {[
                      {
                        question: "Đang trong tình trạng update",
                        answer:
                          "Đang trong tình trạng update",
                      },
                      {
                        question: "Đang trong tình trạng update",
                        answer:
                          "Đang trong tình trạng update",
                      },
                      {
                        question: "Đang trong tình trạng update",
                        answer:
                          "Đang trong tình trạng update",
                      },
                      {
                        question: "Đang trong tình trạng update",
                        answer:
                          "Đang trong tình trạng update",
                      },
                      {
                        question: "Đang trong tình trạng update",
                        answer:
                          "Đang trong tình trạng update",
                      },
                    ].map((faq, index) => (
                      <motion.div
                        key={index}
                        className="rounded-lg border border-pink-200 bg-white shadow-sm"
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <details className="group [&_summary::-webkit-details-marker]:hidden">
                          <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-4 text-pink-500 font-medium">
                            <h3 className="text-lg font-medium">{faq.question}</h3>
                            <div className="group-open:rotate-180 transition-transform">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <polyline points="6 9 12 15 18 9" />
                              </svg>
                            </div>
                          </summary>
                          <div className="border-t border-pink-100 p-4 text-gray-600">
                            <p>{faq.answer}</p>
                          </div>
                        </details>
                      </motion.div>
                    ))}
                  </div>

                  {/* Đăng ký nhận thông báo */}
                  <motion.div
                    className="mt-16 rounded-xl bg-white p-6 shadow-md border border-pink-100"
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="flex flex-col items-center text-center space-y-4">
                      <motion.div
                        className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-pink-100"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-8 w-8 text-pink-500"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                      </motion.div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-pink-500">Ring Ring</h3>
                        <p className="text-gray-500 max-w-[600px]">
                          không biết thêm cái này làm gì,để sau này update cái mới
                        </p>
                      </div>
                      <div className="flex w-full max-w-md flex-col gap-2 sm:flex-row">
                        <input
                          type="email"
                          placeholder="demo"
                          className="flex h-10 w-full rounded-md border border-pink-200 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-300 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                          <Button className="bg-pink-500 hover:bg-pink-600">
                            <HeartIcon className="mr-2 h-4 w-4" /> ????
                          </Button>
                        </motion.div>
                      </div>
                      <p className="text-xs text-gray-400">
                        Chúng tôi tôn không quyền riêng tư của bạn và sẽ chia sẻ thông tin của bạn.
                      </p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.section>
          </main>

          {/* Footer */}
          <motion.footer
            className="w-full border-t py-6 bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="container flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
              <p className="text-center text-sm leading-loose text-gray-500 md:text-left">
              © 2025 Create by . <a href="https://www.facebook.com/mou.guyn/" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline"> Bảo Bảo</a>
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
                    whileHover={{ y: -3, scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Link href={social.href} className="text-pink-400 hover:text-pink-600 transition-colors">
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
          </motion.footer>
        </>
      )}
      {!isLoading && (
  <div className="fixed inset-0 pointer-events-none z-50">
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
      {Array.from({ length: 50 }).map((_, index) => (
        <motion.img
          key={index}
          src="/petal.png" // Link ảnh cánh hoa
          className="absolute w-6 h-6"
          initial={{
            top: "-10%",
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.3, // Giảm độ mờ ban đầu (30% - 80%)
            scale: Math.random() * 0.5 + 0.8, // Cánh hoa to hơn chút
            rotate: Math.random() * 360,
          }}
          animate={{
            top: "100%",
            opacity: 0,
            rotate: Math.random() * 360 + 180,
          }}
          transition={{
            duration: Math.random() * 8 + 6, // Tăng thời gian rơi (4 - 10s)
            delay: Math.random() * 5, // Giữ hiệu ứng rơi ngẫu nhiên
            ease: "easeOut",
            repeat: Infinity,
          }}
          style={{
            transformOrigin: "center",
          }}
        />
      ))}
    </div>
  </div>
)}
    </div>
  )
}

