import Link from "next/link";

export default function Home() {
  return (
    <ol className="list-inside">
      <li>
        <a
          className="hover:underline hover:text-blue-500"
          href="https://github.com/sameerfidai"
          target="_blank"
        >
          github
        </a>
      </li>
      <li>
        <a
          className="hover:underline hover:text-blue-500"
          href="https://www.linkedin.com/in/sameerfidai/"
          target="_blank"
        >
          linkedin
        </a>
      </li>
      <li>
        <Link
          href="/projects"
          className="hover:underline hover:text-blue-500"
        >
          projects
        </Link>
      </li>
      <li>
        <Link
          href="/experience"
          className="hover:underline hover:text-blue-500"
        >
          experience
        </Link>
      </li>
      <li>
        <Link href="/about" className="hover:underline hover:text-blue-500">
          about
        </Link>
      </li>
    </ol>
  );
}
