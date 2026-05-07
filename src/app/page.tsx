import Link from "next/link";
import React from "react";

function Home() {
  return (
    <div>
      <nav>
        <ul className="flex gap-10 p-5">
          <li className="border-2 border-sky-300 p-2 rounded">
            <Link href={"/redux"}>Redux</Link>
          </li>
          <li className="border-2 border-sky-300 p-2  rounded">
            <Link href={"/about"}>Jotai</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Home;
