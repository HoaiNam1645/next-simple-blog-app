import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className='bg-white dark:bg-gray-900 sticky top-0 z-10'>
      <nav className="bg-[lab(94%_-0.1_-1.51)] rounded-lg dark:bg-gray-900 container mx-auto shadow-md flex justify-between items-center p-4">
        <div className='flex gap-1'>
          <Image
            src="/logo.svg"
            alt="Logo"
            width={32}
            height={32}
          />
          <Link href="/" className="text-xl font-bold text-gray-800 dark:text-white pl-1">
            Home
          </Link>
        </div>
        <div className='flex gap-4'>
          <ul className='flex gap-4'>
            <li>
              <Link href="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link href="/home">Create Post</Link>
            </li>
            <li>
              <Link href="/posts">Posts</Link>
            </li>
          </ul>
        </div>
        <div className='flex gap-4'>
          <Link href="/login">Login</Link>
          <Link href="/register">Register</Link>
        </div>
      </nav>
    </header>
  )
}
