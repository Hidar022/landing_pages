"use client";

import { useRouter } from "next/navigation";

export default function NextPageButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/video-editor")}
      className="
        fixed
        bottom-8
        right-8
        z-50
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-black
        text-2xl
        text-white
        shadow-lg
      "
    >
      →
    </button>
  );
}