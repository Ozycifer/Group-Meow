"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Pen, MessageCircle, ImageIcon, Trash2, Camera, User, PanelRight, Save, Check, AlertCircle } from "lucide-react"
import { toast } from "@/hooks/use-toast"

// Dữ liệu mẫu cho các chữ ký
const initialSignatures = [
  {
    id: 1,
    type: "message",
    content: "Nhóm mình là nhóm tuyệt vời nhất! 💖",
    author: "Kiều Anh",
    avatar: "KA",
    color: "#FF6B9D",
    timestamp: "2 giờ trước",
    position: { x: 20, y: 50 },
    rotation: -3,
    imageUrl: "/KAnh.png",
    fontSize: 14,
    fontStyle: "normal",
    backgroundColor: "#FF6B9D20",
  },
  {
    id: 2,
    type: "message",
    content: "Cảm ơn mọi người vì những kỷ niệm tuyệt vời!",
    author: "Văn Hải",
    avatar: "VH",
    color: "#5E72EB",
    timestamp: "1 ngày trước",
    position: { x: 250, y: 120 },
    rotation: 2,
    imageUrl: "/Hải.png",
    fontSize: 14,
    fontStyle: "normal",
    backgroundColor: "#5E72EB20",
  },
  {
    id: 3,
    type: "drawing",
    content: "/placeholder.svg?height=100&width=100&text=🎨",
    author: "Hoàng Du",
    avatar: "HD",
    color: "#FFD166",
    timestamp: "3 ngày trước",
    position: { x: 150, y: 200 },
    rotation: -2,
    imageUrl: "/HD.webp",
    backgroundColor: "#FFD16620",
  },
  {
    id: 4,
    type: "image",
    content: "/12.jpg",
    author: "Bảo Bảo",
    avatar: "BB",
    color: "#06D6A0",
    timestamp: "5 ngày trước",
    position: { x: 400, y: 80 },
    rotation: 3,
    imageUrl: "/zxc.webp",
    backgroundColor: "#06D6A020",
  },
  {
    id: 5,
    type: "message",
    content: "Nhớ mọi người nhiều lắm! ❤️",
    author: "Hoàng Minh",
    avatar: "HM",
    color: "#118AB2",
    timestamp: "1 tuần trước",
    position: { x: 300, y: 250 },
    rotation: -1,
    imageUrl: "/HM.webp",
    fontSize: 16,
    fontStyle: "italic",
    backgroundColor: "#118AB220",
  },
]

// Các màu có sẵn cho chữ ký
const availableColors = [
  "#FF6B9D", // Pink
  "#5E72EB", // Blue
  "#FFD166", // Yellow
  "#06D6A0", // Green
  "#118AB2", // Teal
  "#9D4EDD", // Purple
  "#FF9E00", // Orange
  "#E63946", // Red
]

// Các emoji phổ biến
const popularEmojis = [
  "😊",
  "😂",
  "❤️",
  "🎉",
  "👍",
  "✨",
  "🌟",
  "🔥",
  "🥰",
  "😍",
  "🙏",
  "👋",
  "🤗",
  "🌈",
  "🎂",
  "🎁",
  "🎊",
  "🎵",
  "🎮",
  "📚",
]

// Các kiểu font chữ
const fontStyles = [
  { name: "Bình thường", value: "normal" },
  { name: "In nghiêng", value: "italic" },
  { name: "Đậm", value: "bold" },
  { name: "Đậm nghiêng", value: "italic bold" },
]

export function SignatureWall() {
  // State cho dữ liệu
  const [signatures, setSignatures] = useState(() => {
    // Kiểm tra xem có dữ liệu trong localStorage không
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("wallSignatures")
      return saved ? JSON.parse(saved) : initialSignatures
    }
    return initialSignatures
  })
  
  // State cho UI
  const [activeTab, setActiveTab] = useState("view")
  const [message, setMessage] = useState("")
  const [selectedColor, setSelectedColor] = useState(availableColors[0])
  const [isDrawing, setIsDrawing] = useState(false)
  const [currentUser, setCurrentUser] = useState({
    name: "",
    avatar: "",
    imageUrl: "/placeholder.svg?height=40&width=40&text=😊",
  })
  const [userName, setUserName] = useState("")
  const [userInitials, setUserInitials] = useState("")
  const [draggedItem, setDraggedItem] = useState(null)
  const [canvasContext, setCanvasContext] = useState(null)
  const [drawingMode, setDrawingMode] = useState("pen")
  const [previewPosition, setPreviewPosition] = useState({ x: 200, y: 150 })
  const [previewRotation, setPreviewRotation] = useState(Math.random() * 6 - 3)
  const [uploadedAvatar, setUploadedAvatar] = useState(null)
  const [uploadedImage, setUploadedImage] = useState(null)
  const [messageType, setMessageType] = useState("text") // "text" or "image"
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showStyleOptions, setShowStyleOptions] = useState(false)
  const [fontSize, setFontSize] = useState(14)
  const [fontStyle, setFontStyle] = useState("normal")
  const [backgroundColor, setBackgroundColor] = useState(`${availableColors[0]}20`)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [showHelpDialog, setShowHelpDialog] = useState(false)
  const [brushSize, setBrushSize] = useState(3)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [isUserProfileComplete, setIsUserProfileComplete] = useState(false)
  
  // Refs
  const canvasRef = useRef(null)
  const wallRef = useRef(null)
  const avatarInputRef = useRef(null)
  const imageInputRef = useRef(null)
  
  // Lưu dữ liệu vào localStorage khi signatures thay đổi
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("wallSignatures", JSON.stringify(signatures))
    }
  }, [signatures])
  
  // Khởi tạo canvas khi component được mount
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      setCanvasContext(ctx)
      
      // Thiết lập màu và độ dày nét vẽ
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = brushSize
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      
      // Xóa canvas
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [activeTab])
  
  // Cập nhật màu cho canvas khi màu được thay đổi
  useEffect(() => {
    if (canvasContext) {
      canvasContext.strokeStyle = selectedColor
    }
  }, [selectedColor, canvasContext])
  
  // Cập nhật độ dày nét vẽ
  useEffect(() => {
    if (canvasContext) {
      canvasContext.lineWidth = brushSize
    }
  }, [brushSize, canvasContext])
  
  // Cập nhật chữ cái đầu khi tên người dùng thay đổi
  useEffect(() => {
    if (userName) {
      // Lấy chữ cái đầu của mỗi từ trong tên
      const initials = userName
        .split(' ')
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()
        .substring(0, 2); // Giới hạn 2 ký tự
      
      setUserInitials(initials)
      setCurrentUser({
        ...currentUser,
        name: userName,
        avatar: initials
      })
      
      // Kiểm tra xem hồ sơ người dùng đã hoàn chỉnh chưa
      setIsUserProfileComplete(userName.trim().length > 0)
    } else {
      setIsUserProfileComplete(false)
    }
  }, [userName])
  
  // Cập nhật màu nền khi màu được thay đổi
  useEffect(() => {
    setBackgroundColor(`${selectedColor}20`)
  }, [selectedColor])
  
  // Xử lý sự kiện vẽ trên canvas
  const startDrawing = (e) => {
    if (!canvasContext) return
    
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    setIsDrawing(true)
    canvasContext.beginPath()
    canvasContext.moveTo(x, y)
  }
  
  const draw = (e) => {
    if (!isDrawing || !canvasContext) return
    
    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    if (drawingMode === "pen") {
      canvasContext.lineTo(x, y)
      canvasContext.stroke()
    } else if (drawingMode === "eraser") {
      canvasContext.save()
      canvasContext.globalCompositeOperation = 'destination-out'
      canvasContext.beginPath()
      canvasContext.arc(x, y, brushSize * 2, 0, Math.PI * 2, false)
      canvasContext.fill()
      canvasContext.restore()
    }
  }
  
  const stopDrawing = () => {
    setIsDrawing(false)
  }
  
  // Xóa canvas
  const clearCanvas = () => {
    if (canvasContext) {
      canvasContext.fillStyle = 'white'
      canvasContext.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)
    }
  }
  
  // Lưu hình vẽ từ canvas
  const saveDrawing = () => {
    if (!isUserProfileComplete) {
      toast({
        title: "Chưa thể lưu chữ ký",
        description: "Vui lòng nhập tên của bạn trước khi lưu chữ ký",
        variant: "destructive"
      })
      return
    }
    
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL()
      
      const newSignature = {
        id: Date.now(),
        type: "drawing",
        content: dataUrl,
        author: currentUser.name,
        avatar: currentUser.avatar,
        color: selectedColor,
        timestamp: "Vừa xong",
        position: previewPosition,
        rotation: previewRotation,
        imageUrl: uploadedAvatar || currentUser.imageUrl,
        backgroundColor: backgroundColor,
      }
      
      setSignatures([...signatures, newSignature])
      clearCanvas()
      setActiveTab("view")
      
      // Hiển thị thông báo thành công
      toast({
        title: "Lưu thành công!",
        description: "Chữ ký của bạn đã được thêm vào tường",
        variant: "default"
      })
    }
  }
  
  // Thêm tin nhắn mới
  const addMessage = () => {
    if (!isUserProfileComplete) {
      toast({
        title: "Chưa thể gửi tin nhắn",
        description: "Vui lòng nhập tên của bạn trước khi gửi tin nhắn",
        variant: "destructive"
      })
      return
    }
    
    if (messageType === "text" && !message.trim()) {
      toast({
        title: "Chưa thể gửi tin nhắn",
        description: "Vui lòng nhập nội dung tin nhắn",
        variant: "destructive"
      })
      return
    }
    
    if (messageType === "image" && !uploadedImage) {
      toast({
        title: "Chưa thể gửi tin nhắn",
        description: "Vui lòng tải lên một hình ảnh",
        variant: "destructive"
      })
      return
    }
    
    const newSignature = {
      id: Date.now(),
      type: messageType === "text" ? "message" : "image",
      content: messageType === "text" ? message : uploadedImage,
      author: currentUser.name,
      avatar: currentUser.avatar,
      color: selectedColor,
      timestamp: "Vừa xong",
      position: previewPosition,
      rotation: previewRotation,
      imageUrl: uploadedAvatar || currentUser.imageUrl,
      fontSize: fontSize,
      fontStyle: fontStyle,
      backgroundColor: backgroundColor,
    }
    
    setSignatures([...signatures, newSignature])
    setMessage("")
    setUploadedImage(null)
    setActiveTab("view")
    
    // Hiển thị thông báo thành công
    toast({
      title: "Gửi thành công!",
      description: messageType === "text" ? "Tin nhắn của bạn đã được thêm vào tường" : "Hình ảnh của bạn đã được thêm vào tường",
      variant: "default"
    })
  }
  
  // Xử lý kéo thả các chữ ký
  const handleDragStart = (id, e) => {
    setDraggedItem(id)
  }
  
  const handleDragEnd = (id, info) => {
    setDraggedItem(null)
    
    // Cập nhật vị trí mới cho chữ ký
    setSignatures(signatures.map(sig => {
      if (sig.id === id) {
        return {
          ...sig,
          position: {
            x: sig.position.x + info.offset.x,
            y: sig.position.y + info.offset.y
          }
        }
      }
      return sig
    }))
  }
  
  // Xóa chữ ký
  const deleteSignature = (id) => {
    setSignatures(signatures.filter(sig => sig.id !== id))
    toast({
      title: "Đã xóa",
      description: "Đã xóa mục khỏi tường ký tên",
      variant: "default"
    })
  }
  
  // Xóa tất cả chữ ký
  const clearAllSignatures = () => {
    setSignatures([])
    setShowConfirmDialog(false)
    toast({
      title: "Đã xóa tất cả",
      description: "Tường ký tên đã được làm sạch",
      variant: "default"
    })
  }
  
  // Tạo vị trí ngẫu nhiên cho chữ ký mới
  const generateRandomPosition = () => {
    if (wallRef.current) {
      const wall = wallRef.current
      const rect = wall.getBoundingClientRect()
      
      const x = Math.random() * (rect.width - 200) + 50
      const y = Math.random() * (rect.height - 200) + 50
      
      setPreviewPosition({ x, y })
      setPreviewRotation(Math.random() * 6 - 3)
    }
  }
  
  // Tạo vị trí ngẫu nhiên khi chuyển tab
  useEffect(() => {
    if (activeTab === "message" || activeTab === "drawing") {
      generateRandomPosition()
    }
  }, [activeTab])
  
  // Xử lý tải lên avatar
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedAvatar(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }
  
  // Xử lý tải lên hình ảnh cho tin nhắn
  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setUploadedImage(e.target.result)
      }
      reader.readAsDataURL(file)
    }
  }
  
  // Thêm emoji vào tin nhắn
  const addEmoji = (emoji) => {
    setMessage(prev => prev + emoji)
    setShowEmojiPicker(false)
  }
  
  // Lưu thông tin người dùng
  const saveUserProfile = () => {
    if (!userName.trim()) {
      toast({
        title: "Chưa thể lưu thông tin",
        description: "Vui lòng nhập tên của bạn",
        variant: "destructive"
      })
      return
    }
    
    setIsUserProfileComplete(true)
    setShowSuccessMessage(true)
    
    // Ẩn thông báo thành công sau 3 giây
    setTimeout(() => {
      setShowSuccessMessage(false)
    }, 3000)
    
    toast({
      title: "Đã lưu thông tin",
      description: "Thông tin của bạn đã được lưu thành công",
      variant: "default"
    })
  }

  return (
    <div className="w-full bg-gradient-to-br from-white/90 to-pink-50/90 dark:from-gray-800/90 dark:to-gray-900/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-200 dark:border-pink-800 relative overflow-hidden">
      {/* Hiệu ứng nền */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-pink-300/10 to-pink-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-br from-purple-300/10 to-purple-500/10 rounded-full blur-xl"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text flex items-center gap-2">
            <Pen className="h-5 w-5 text-pink-500" />
            Tường ký tên nhóm
          </h3>
          <div className="flex items-center gap-2">
            <Badge className="bg-gradient-to-r from-pink-500 to-purple-500 text-white">
              {signatures.length} chữ ký
            </Badge>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-8 w-8 rounded-full border-pink-200 text-pink-500 hover:bg-pink-50 dark:border-pink-800 dark:text-pink-400 dark:hover:bg-pink-900/20"
              onClick={() => setShowHelpDialog(true)}
            >
              <AlertCircle className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Thông tin người dùng */}
        <Card className="mb-6 border-pink-100 dark:border-pink-800 overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-pink-100 to-purple-100 dark:from-pink-900/30 dark:to-purple-900/30 pb-3">
            <CardTitle className="text-lg flex items-center gap-2 text-pink-700 dark:text-pink-300">
              <User className="h-5 w-5" />
              Thông tin của bạn
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-5">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="relative">
                <Avatar className="h-20 w-20 border-2 border-pink-200 dark:border-pink-800">
                  <AvatarImage src={uploadedAvatar || "/placeholder.svg?height=80&width=80&text=😊"} alt="Avatar" />
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-500 text-white text-xl">
                    {userInitials || "?"}
                  </AvatarFallback>
                </Avatar>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-white dark:bg-gray-800 border border-pink-200 dark:border-pink-800 text-pink-500"
                  onClick={() => avatarInputRef.current?.click()}
                >
                  <Camera className="h-4 w-4" />
                </Button>
                <input 
                  type="file" 
                  ref={avatarInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleAvatarUpload}
                />
              </div>
              <div className="flex-1 space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                    Tên của bạn <span className="text-red-500">*</span>
                  </label>
                  <Input
                    placeholder="Nhập tên của bạn"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="border-pink-200 dark:border-pink-800 focus:border-pink-400 dark:focus:border-pink-600"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Thông tin của bạn sẽ hiển thị cùng với tin nhắn hoặc chữ ký
                  </p>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
                    onClick={saveUserProfile}
                  >
                    <Save className="h-4 w-4 mr-1" /> Lưu thông tin
                  </Button>
                </div>
                
                {/* Thông báo thành công */}
                <AnimatePresence>
                  {showSuccessMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 p-2 rounded-md text-sm flex items-center gap-2"
                    >
                      <Check className="h-4 w-4" /> Thông tin của bạn đã được lưu thành công!
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="view" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="w-full grid grid-cols-3 mb-6">
            <TabsTrigger value="view" className="flex items-center gap-1">
              <ImageIcon className="h-4 w-4" /> Xem tường
            </TabsTrigger>
            <TabsTrigger value="message" className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" /> Để lại tin nhắn
            </TabsTrigger>
            <TabsTrigger value="drawing" className="flex items-center gap-1">
              <Pen className="h-4 w-4" /> Vẽ chữ ký
            </TabsTrigger>
          </TabsList>

          <TabsContent value="view" className="mt-0">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <PanelRight className="h-4 w-4 text-pink-500" /> Tường ký tên
              </h4>
              <Button
                variant="outline"
                size="sm"
                className="border-red-200 text-red-500 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
                onClick={() => setShowConfirmDialog(true)}
              >
                <Trash2 className="h-4 w-4 mr-1" /> Xóa tất cả
              </Button>
            </div>
            
            <div 
              ref={wallRef}
              className="relative w-full h-[500px] bg-white dark:bg-gray-900 rounded-xl shadow-inner overflow-hidden border border-pink-100 dark:border-pink-800"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4

