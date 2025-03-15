import { SignatureWall } from "@/components/signature-wall"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"

export default function SignatureWallPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center">
          <Link href="/">
            <Button
              variant="ghost"
              className="text-pink-500 hover:text-pink-600 hover:bg-pink-50 dark:text-pink-400 dark:hover:bg-pink-900/20"
            >
              <ChevronLeft className="h-4 w-4 mr-2" />
              Quay lại trang chính
            </Button>
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
          Tường ký tên nhóm
        </h1>

        <div className="max-w-5xl mx-auto">
          <SignatureWall />
        </div>
      </div>
    </div>
  )
}

