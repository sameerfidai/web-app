export default function About() {
  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div className="text-lg font-[family-name:var(--font-geist-mono)]">
          <div className="mb-8">
            <p>cs master&apos;s student at georgia tech</p>
          </div>

          <div className="mb-8">
            <p>work:</p>
            <ul className="list-inside mt-2 opacity-70">
              <li>
                software engineer II -{" "}
                <span className="text-[#00bfff]">AT&T</span>
              </li>
            </ul>
          </div>

          <div className="mb-8">
            <p>education:</p>
            <ul className="list-inside mt-2 opacity-70">
              <li
                className="font-semibold"
                style={{
                  backgroundImage: "linear-gradient(to right, #facc15, #a16207)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  WebkitTextFillColor: "transparent",
                }}
              >
                georgia institute of technology
              </li>
              <li className="text-yellow-500">
                M.S. in computer science, expected. 2027
              </li>
            </ul>
            <ul className="list-inside mt-4 opacity-70">
              <li
                className="font-semibold"
                style={{
                  backgroundImage: "linear-gradient(to right, #f87171, #b91c1c)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  WebkitTextFillColor: "transparent",
                }}
              >
                university of georgia
              </li>
              <li className="text-red-500">B.S. in computer science, 2024</li>
            </ul>
          </div>

          <div className="mb-8">
            <p>interests:</p>
            <ul className="list-inside mt-2 opacity-70">
              <li>building things</li>
              <li>soccer</li>
              <li>basketball</li>
              <li>video games</li>
            </ul>
          </div>

          <div>
            <p>currently:</p>
            <ul className="list-inside mt-2 opacity-70">
              <li>learning guitar</li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="row-start-3 flex gap-6 flex-wrap items-center justify-center"></footer>
    </div>
  );
}
