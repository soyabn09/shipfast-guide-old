import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

async function getData(url) {
  const res = await fetch(`https://metatags.io/api/hello?url=${url}`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }

  return res.json();
}

function valid(url) {
  let testing = /\.(png|jpg|jpeg|svg|gif)(\?.*)?$/i.test(url);
  const check = ["s3-alpha.figma.com", "i.imgur.com"];
  const domain = [
    ...url.matchAll(/^(?:https?:\/\/)?(?:[^@/\n]+@)?(?:www\.)?([^:/\n]+)/gim),
  ][0][1];
  if (check.includes(domain)) {
    testing = false;
  }
  const test = { testing, url, check, domain };
  console.log(test);
  return testing;
}

const Embed = async ({ url, id, border, bg, image }) => {
  const data = await getData(url);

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
        <p className="text-lg font-bold tracking-tight text-gray-200 drop-shadow">
          {data.title}
        </p>
        <p className="text-gray-300 drop-shadow">{data.description}</p>
      </div>
      <div
        className={twMerge("absolute inset-0 z-10 bg-gray-950/70", bg)}
      ></div>
      <Image
        className="absolute inset-0 h-full w-full object-cover object-center"
        src={valid(data.image) ? data.image : image}
        alt={data.siteName}
        fill={true}
      />
    </Link>
  );
};

export default Embed;
