import { ContentRendererProps } from "@/types/content";

export function VideoRenderer({ block }: ContentRendererProps) {
  const videoData = JSON.parse(block.content);

  return (
    <div className="my-4 p-4 border rounded-lg">
      <video
        src={videoData.url}
        controls
        className="w-full rounded"
        poster={videoData.thumbnail}
      >
        Your browser does not support the video tag.
      </video>
      {videoData.caption && (
        <p className="mt-2 text-sm text-gray-600">{videoData.caption}</p>
      )}
    </div>
  );
}
