export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">
            Atib
          </h2>

          <p className="mt-2 text-gray-400">
            Computer Science Engineering Student | Software Developer
          </p>
        </div>

        <div className="flex gap-6 mt-6 md:mt-0">
          <a
            href="https://github.com/atibsiddiqui"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            GitHub
          </a>

          <a
            href="YOUR_LINKEDIN_LINK"
            target="_blank"
            className="hover:text-blue-400 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="hover:text-blue-400 transition"
          >
            Email
          </a>
        </div>

      </div>

      <div className="text-center mt-8 text-gray-500 text-sm">
        © {year} Atib. All Rights Reserved.
      </div>
    </footer>
  );
}