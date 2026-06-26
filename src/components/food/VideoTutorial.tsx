type VideoTutorialProps = {
  youtubeUrl: string | null;
};

function getYouTubeId(url: string) {
  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.replace("/", "");
    }

    return parsedUrl.searchParams.get("v");
  } catch {
    return null;
  }
}

export default function VideoTutorial({
  youtubeUrl,
}: VideoTutorialProps) {
  const videoId = youtubeUrl ? getYouTubeId(youtubeUrl) : null;

  if (!videoId) return null;

  return (
    <section>
      <a
        href={`https://youtu.be/${videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 rounded-full bg-[#1F1714] px-7 py-4 font-semibold text-white transition hover:bg-[#2D221E]"
      >
        ▶ Watch Tutorial
      </a>
    </section>
  );
}