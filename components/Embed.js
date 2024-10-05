import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

async function fetchMetadata(url) {
  const res = await fetch(`https://metatags.io/api/hello?url=${url}`);
  if (!res.ok) {
    throw new Error("Failed to fetch metadata");
  }
  return res.json();
}

function isValidImageUrl(url) {
  const imageExtensionRegex = /\.(png|jpg|jpeg|svg|gif)(\?.*)?$/i;
  const excludedDomains = ["s3-alpha.figma.com", "i.imgur.com"];
  const domain = new URL(url).hostname.replace(/^www\./, "");
  return imageExtensionRegex.test(url) && !excludedDomains.includes(domain);
}

const Embed = async ({ url, id, border, bg, image }) => {
  const data = await fetchMetadata(url);

  return (
    <Link
      className={twMerge(
        "relative block cursor-pointer overflow-hidden rounded-xl border-2 border-dashed border-gray-500/50 duration-100 hover:border-gray-500",
        border,
      )}
      href={url}
      target="_blank"
      id={id}
    >
      <div className="relative z-20 space-y-6 px-16 py-16 text-center">
        <h2 className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
          {data.title}
        </h2>
        <p className="text-gray-300 drop-shadow">{data.description}</p>
      </div>
      <div className={twMerge("absolute inset-0 z-10 bg-gray-950/70", bg)} />
      <Image
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={isValidImageUrl(data.image) ? data.image : image}
        alt={data.siteName || "Embedded content"}
        fill={true}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </Link>
  );
};

export default Embed;
