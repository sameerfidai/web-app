export default function About() {
  return (
    <div>
      <div className="mb-8">
        <p>cs master&apos;s student at georgia tech</p>
      </div>

      <div className="mb-8">
        <p>work:</p>
        <ul className="list-inside mt-2 opacity-70">
          <li>
            senior software engineer -{" "}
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
            M.S. in computer science (machine learning), expected. 2027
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
  );
}
