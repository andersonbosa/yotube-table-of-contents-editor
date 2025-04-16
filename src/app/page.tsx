'use client'

import YouTubeTimestampsEditor from "@/components/youtube-timestamps-editor";


export default function Home() {
  return (
    <>
      <div>
        <footer className="text-sm text-neutral-300 my-6 text-center">
          Created by <a href="https://www.linkedin.com/in/andersonbosa/" target="_blank" className="underline hover:text-white">Anderson Bosa</a>
        </footer>
        <YouTubeTimestampsEditor />
      </div>
    </>
  );
}
