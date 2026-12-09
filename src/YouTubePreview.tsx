import { useEffect, useState } from "react";
import { Play } from "lucide-react";

interface VideoDetails {
  title: string;
  channel: string;
}

export function YouTubePreview({ id, url }: { id: string; url: string }) {
  const [details, setDetails] = useState<VideoDetails>();

  useEffect(() => {
    const controller = new AbortController();
    const watchUrl = `https://www.youtube.com/watch?v=${id}`;
    const endpoint = `https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(watchUrl)}`;
    void fetch(endpoint, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const data = await response.json();
        if (!controller.signal.aborted && typeof data?.title === "string") {
          setDetails({
            title: data.title,
            channel:
              typeof data.author_name === "string" ? data.author_name : "",
          });
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, [id]);

  const title = details?.title || "Watch on YouTube";
  return (
    <a
      className="nopan youtube-preview"
      draggable={false}
      href={url}
      target="_blank"
      rel="noreferrer"
      onDoubleClick={(event) => event.stopPropagation()}
    >
      <div className="youtube-thumbnail">
        <img
          src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`}
          draggable={false}
          alt="Video thumbnail"
        />
        <span className="youtube-play" aria-hidden="true">
          <Play size={18} fill="currentColor" />
        </span>
      </div>
      <div className="youtube-source" title={url}>
        YouTube{details?.channel && ` · ${details.channel}`}
      </div>
      <div className="youtube-title" title={title}>
        {title}
      </div>
    </a>
  );
}
