import Image from "next/image";
import Link from "next/link";

export type PostCardData = {
  title: string;
  image: string | null;
  href: string;
  readTime: string;
  external?: boolean;
};

/** Blog card used on the homepage and the /blog page. */
export default function PostCard({ post }: { post: PostCardData }) {
  const linkProps = post.external ? { target: "_blank", rel: "noreferrer" } : {};
  const LinkTag = post.external ? "a" : Link;

  return (
    <li className="flex flex-col rounded-[28px] bg-soft p-8 max-sm:rounded-3xl max-sm:p-5">
      <LinkTag href={post.href} {...linkProps} className="group block">
        <div className="relative aspect-[370/220] overflow-hidden rounded-[20px] bg-white">
          {post.image && (
            <Image
              src={post.image}
              alt=""
              fill
              unoptimized={post.image.startsWith("/api/")}
              sizes="(max-width: 640px) 100vw, 370px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
        </div>
        <h3 className="mt-6 line-clamp-2 text-[22px] leading-[1.45] tracking-[-0.01em] text-ink max-sm:text-[19px]">
          {post.title}
        </h3>
      </LinkTag>
      <div className="mt-auto flex items-center justify-between pt-7">
        <LinkTag
          href={post.href}
          {...linkProps}
          className="inline-flex h-[54px] items-center justify-center rounded-full bg-white px-8 text-[15px] font-medium text-ink shadow-[0_1px_3px_rgba(16,24,40,0.06)] transition-shadow hover:shadow-[0_4px_14px_rgba(16,24,40,0.1)]"
        >
          Read Article
        </LinkTag>
        <span className="flex items-center gap-2 text-sm text-muted">
          <span className="h-1 w-1 rounded-full bg-muted" />
          {post.readTime}
        </span>
      </div>
    </li>
  );
}
