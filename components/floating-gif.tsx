"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

export function FloatingGif() {
  const [isVisible, setIsVisible] = useState(true)
  const [currentAnimation, setCurrentAnimation] = useState(0)

  // Danh sách các animation patterns khác nhau cho con nhện
  const animationPatterns = [
    "crawling", // Bò ngang màn hình
    
    
  ]

  // Thay đổi pattern animation mỗi 8 giây
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAnimation((prev) => (prev + 1) % animationPatterns.length)
    }, 8000)

    return () => clearInterval(interval)
  }, [animationPatterns.length])

  // Ẩn/hiện GIF ngẫu nhiên
  useEffect(() => {
    const toggleInterval = setInterval(() => {
      setIsVisible((prev) => !prev)
    }, 20000) // Ẩn/hiện mỗi 20 giây

    return () => clearInterval(toggleInterval)
  }, [])

  if (!isVisible) return null

  const currentPattern = animationPatterns[currentAnimation]

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {/* Con nhện bò ngang màn hình */}
      {currentPattern === "crawling" && (
        <>
          {/* Bò từ trái sang phải */}
          <motion.div
            className="absolute"
            initial={{ x: -100, y: "20vh" }}
            animate={{
              x: "100vw",
              y: ["20vh", "25vh", "15vh", "30vh", "20vh"],
            }}
            transition={{
              duration: 15,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "linear",
              y: {
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                ease: "easeInOut",
              },
            }}
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 0.9, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/hehe.gif"
                alt="Cute spider crawling"
                width={60}
                height={60}
                className="drop-shadow-lg"
                unoptimized
              />
            </motion.div>
          </motion.div>

          {/* Bò từ phải sang trái (delay) */}
          <motion.div
            className="absolute"
            initial={{ x: "100vw", y: "70vh" }}
            animate={{
              x: -100,
              y: ["70vh", "75vh", "65vh", "80vh", "70vh"],
            }}
            transition={{
              duration: 12,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "linear",
              delay: 7,
              y: {
                duration: 2.5,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
                ease: "easeInOut",
              },
            }}
          >
            <motion.div
              animate={{
                rotate: [0, -8, 8, 0],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              style={{ transform: "scaleX(-1)" }}
            >
              <Image
                src="/hehe.gif"
                alt="Cute spider crawling back"
                width={60}
                height={60}
                className="drop-shadow-lg"
                unoptimized
              />
            </motion.div>
          </motion.div>
        </>
      )}

      {/* Con nhện nhảy lên xuống */}
      {currentPattern === "bouncing" && (
        <motion.div
          className="absolute"
          style={{ left: "50%", transform: "translateX(-50%)" }}
          initial={{ y: "100vh" }}
          animate={{
            y: ["100vh", "10vh", "100vh"],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/hehe.gif"
              alt="Cute spider bouncing"
              width={80}
              height={80}
              className="drop-shadow-xl"
              unoptimized
            />
          </motion.div>
        </motion.div>
      )}

      {/* Con nhện xoay tròn */}
      {currentPattern === "spinning" && (
        <motion.div
          className="absolute"
          style={{
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          <motion.div
            style={{
              width: "200px",
              height: "200px",
              position: "relative",
            }}
          >
            <motion.div
              className="absolute"
              style={{
                top: "0",
                left: "50%",
                transform: "translateX(-50%)",
              }}
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/hehe.gif"
                alt="Cute spider spinning"
                width={70}
                height={70}
                className="drop-shadow-lg"
                unoptimized
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}

      {/* Con nhện đi zic zac */}
      {currentPattern === "zigzag" && (
        <motion.div
          className="absolute"
          initial={{ x: -100, y: "50vh" }}
          animate={{
            x: "100vw",
            y: ["50vh", "20vh", "80vh", "30vh", "70vh", "10vh", "90vh", "40vh", "50vh"],
          }}
          transition={{
            duration: 20,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            y: {
              duration: 20,
              ease: "easeInOut",
            },
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 15, -15, 0],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/hehe.gif"
              alt="Cute spider zigzag"
              width={65}
              height={65}
              className="drop-shadow-lg"
              unoptimized
            />
          </motion.div>
        </motion.div>
      )}

      {/* Hiệu ứng web nhện (chỉ hiển thị khi con nhện đang crawling) */}
      {currentPattern === "crawling" && (
        <>
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              initial={{
                x: `${20 + i * 15}%`,
                y: `${30 + i * 10}%`,
                opacity: 0,
              }}
              animate={{
                opacity: [0, 0.3, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            >
              <div className="w-1 h-1 bg-gray-400 rounded-full relative">
                {/* Tạo hiệu ứng sợi tơ nhện */}
                <div className="absolute w-20 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent top-0 left-0 transform -translate-x-1/2 rotate-45"></div>
                <div className="absolute w-20 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent top-0 left-0 transform -translate-x-1/2 -rotate-45"></div>
              </div>
            </motion.div>
          ))}
        </>
      )}

      {/* Hiệu ứng sparkles đặc biệt cho con nhện */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            opacity: 0,
          }}
          animate={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 3,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            ease: "easeInOut",
            delay: i * 2,
          }}
        >
          <motion.div
            animate={{
              rotate: [0, 360],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-yellow-400 rounded-full blur-sm"></div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
