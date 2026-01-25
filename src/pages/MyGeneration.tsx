import { useEffect, useState } from "react";
import SoftBackdrop from "../components/SoftBackdrop";
import { dummyThumbnails, type IThumbnail } from "../assets/assets";
import { useNavigate, useParams, Link } from "react-router";
import { ArrowUpRightIcon, DownloadIcon, TrashIcon } from "lucide-react";

const MyGeneration = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const aspectRatioClasses: Record<string, string> = {
    "16:9": "aspect-video",
    "1:1": "aspect-square",
    "9:16": "aspect-[9/16]",
  };
  const [thumbnails, setThumbnails] = useState<IThumbnail[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchThumbnail = async () => {
    setLoading(true);

    // simulate API delay
    setTimeout(() => {
      setThumbnails(dummyThumbnails as unknown as IThumbnail[]);
      setLoading(false);
    }, 300);
  };

  const handleDownload = (image_url: string) => {
    window.open(image_url, "_blank");
  };

  const handleDelete = async (id: string) => {
    setThumbnails((prev) => prev.filter((t) => t._id !== id));
  };

  useEffect(() => {
    fetchThumbnail();
  }, []);
  return (
    <>
      <SoftBackdrop />
      <div className="mt-32 min-h-screen px-6 md:px-16 lg:px24 xl:px-32">
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-200">My Generations</h1>
          <p className="text-sm text-zinc-400 mt-1">
            View and manage all your AI-generated thumbnails
          </p>
        </div>
        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/6 border border-white/10 animate-pulse h-[260px]"
              />
            ))}
          </div>
        )}
        {/* Empty State */}
        {!loading && thumbnails.length === 0 && (
          <div className="text-center my-24">
            <h3 className="text-lg font-semibold to-zinc-200">
              No thumbnails yet
            </h3>
            <p className="text-sm text-zinc-400 mt-2">
              Generate your first thumbnail to see it here
            </p>
          </div>
        )}

        {/* Grid */}
        {!loading && thumbnails.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 2xl:columns-4 gap-8">
            {thumbnails.map((thum: IThumbnail) => {
              const aspectClass =
                aspectRatioClasses[thum.aspect_ratio || "16:9"];
              return (
                <div
                  key={thum._id}
                  onClick={() => navigate(`/generate/${thum._id}`)}
                  className="mb-8 group relative cursor-pointer rounded-2xl bg-white/6 border border-white/10 transition shadow-xl break-inside-avoid"
                >
                  {/* Image */}
                  <div
                    className={`relative overflow-hidden rounded-t-2xl ${aspectClass} bg-black`}
                  >
                    {thum.image_url ? (
                      <img src={thum.image_url} alt={thum.title} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-sm text-zinc-400">
                        {thum.isGenerating ? "Generating..." : "No Image"}
                      </div>
                    )}
                    {thum.isGenerating && (
                      <div className="absolute inset-0 bg-black/50 items-center justify-center text-sm font-medium text-white">
                        Generating...
                      </div>
                    )}
                  </div>
                  {/* Content */}
                  <div className="p-4 space-y-2">
                    <h3 className="text-sm font-semibold text-zinc-100 line-clamp-2">
                      {thum.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-sm text-zinc-400">
                      <span className="px-2 py-0.5 roundex bg-white/8">
                        {thum.style}
                      </span>
                      <span className="px-2 py-0.5 roundex bg-white/8">
                        {thum.aspect_ratio}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-500">
                      {new Date(thum.createdAt!).toDateString()}
                    </p>
                  </div>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-2 right-2 max-sm:flex sm:hidden group-hover:flex gap-1.5"
                  >
                    <TrashIcon
                      onClick={() => handleDelete(thum._id)}
                      className="size-6 bg-black/50 p-1 rounded hover:bg-pink-600 transition-all"
                    />

                    <DownloadIcon
                      onClick={() => handleDownload(thum.image_url!)}
                      className="size-6 bg-black/50 p-1 rounded hover:bg-pink-600 transition-all"
                    />
                    <Link
                      target="_blank"
                      to={`/preview?thumbnail_url=${thum.image_url}&title=${thum.title}`}
                    >
                      <ArrowUpRightIcon className="size-6 bg-black/50 p-1 rounded hover:bg-pink-600 transition-all" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default MyGeneration;
