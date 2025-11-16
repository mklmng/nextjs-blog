import Image from "next/image";
import Link from "next/link";
import logo from "@/public/globe.svg";

export default function Header() {
  return (
    <header className="border-black/10 border-b h-10 flex items-center justify-between px-5">
      <Link href="/">
        <Image src={logo} alt="logo" width={30} height={30} className="rounded-full" priority={true} />
      </Link>
      <nav>
        <ul className="flex items-center gap-3">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/posts">Posts</Link>
          </li>
      </ul>
      </nav>
    </header>
  )
}
