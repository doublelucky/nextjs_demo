/*
 * @Author: chenhanping97@gmail.com
 * @Date: 2026-05-12 11:09:46
 * @LastEditors: chenhanping97@gmail.com
 * @LastEditTime: 2026-05-12 11:17:43
 * @FilePath: \my-app\src\app\screen\[id]\page.tsx
 */

"use client"
import { useParams } from "next/navigation"

export default function APage() {
  const p = useParams()
  console.log(p)
  return (
      <div>
          <h1>A Page</h1>
      </div>
  )
}