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

export default function VideoTutorial({ youtubeUrl }: VideoTutorialProps) {
  const videoId = youtubeUrl ? getYouTubeId(youtubeUrl) : null;

  return (
    <section className="space-y-5">
      <h2 className="text-2xl font-bold text-zinc-950">Tutorial Video</h2>
      {videoId ? (
        <div className="overflow-hidden rounded-lg border border-black/10 bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}`}
            title="Recipe tutorial video"
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="rounded-lg border border-black/10 bg-white p-5 text-zinc-600">
          Tutorial not available.
        </p>
      )}
    </section>
  );
}
