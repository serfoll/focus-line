import Link from "next/link";

export default function Header() {
  return (
    <header className="container p-4 mx-auto bg-neutral-600/20 backdrop-blur-3xl rounded-full sticky top-0 mt-4 border-neutral-200/50 border-[0.5] shadow-neutral-800/20 shadow-md">
      <h1 className="font-bold text-3xl ">
        <Link className="hover:text-rose-400" href="/">
          Focus Line
        </Link>
      </h1>
    </header>
  );
}
