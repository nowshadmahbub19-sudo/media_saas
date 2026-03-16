"use client";

import { DownloadIcon, PlayCircleIcon } from "lucide-react";
import { CldVideoPlayer } from "next-cloudinary";
import "next-cloudinary/dist/cld-video-player.css";
import type { Video } from "@/types";

interface VideoCardProps {
  video: Video;
  onDownload: (url: string, title: string) => void;
}

export default function VideoCard({ video, onDownload }: VideoCardProps) {
  const deliveryUrl = `https://res.cloudinary.com/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/video/upload/f_auto,q_auto/${video.publicId}.mp4`;

  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_18px_40px_rgba(0,0,0,0.24)]">
      <div className="border-b border-white/10 bg-black/20 p-3">
        <CldVideoPlayer
          width="960"
          height="540"
          src={video.publicId}
          className="aspect-video w-full"
        />
      </div>

      <div className="space-y-4 p-5">
        <div>
          <h2 className="text-lg font-semibold text-white">{video.title}</h2>
          <p className="mt-2 line-clamp-2 text-sm text-slate-300">
            {video.description || "No description provided."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm text-slate-400">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Original
            </p>
            <p>{video.originalSize}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Compressed
            </p>
            <p>{video.compressed}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.2em] text-cyan-100/80">
            <PlayCircleIcon className="h-4 w-4" />
            {video.duration.toFixed(1)}s
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-200"
            onClick={() => onDownload(deliveryUrl, video.title)}
          >
            <DownloadIcon className="h-4 w-4" />
            Download
          </button>
        </div>
      </div>
    </article>
  );
}
