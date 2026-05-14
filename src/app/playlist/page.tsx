/*
 * @Author: chenhanping97@gmail.com
 * @Date: 2026-05-12 10:47:37
 * @LastEditors: chenhanping97@gmail.com
 * @LastEditTime: 2026-05-12 11:23:09
 * @FilePath: \my-app\src\app\playlist\page.tsx
 */
import Link from "next/link"
export default function APage() {
    return (
        <div>
            <h1>A Page</h1>
            <Link href="/blog/b">跳转B</Link>
        </div>
    )
}
