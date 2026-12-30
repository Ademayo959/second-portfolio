import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/**
 * Renders post content. Raw HTML in the markdown is ignored and unsafe
 * link protocols are stripped, so content can't inject scripts.
 */
export default function Markdown({ content }: { content: string }) {
  return (
    <div className="prose prose-lg max-w-none prose-neutral prose-headings:font-semibold prose-headings:tracking-[-0.02em] prose-headings:text-ink prose-p:text-[#4a4a52] prose-a:text-ink prose-a:underline-offset-4 prose-strong:text-ink prose-img:rounded-2xl prose-pre:rounded-2xl prose-pre:bg-night prose-blockquote:border-l-ink prose-blockquote:font-normal prose-blockquote:text-[#55555d] max-sm:prose-base">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const external = href?.startsWith("http");
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
                {children}
              </a>
            );
          },
          img: ({ src, alt }) =>
            typeof src === "string" ? (
              // eslint-disable-next-line @next/next/no-img-element -- uploaded images have unknown sizes
              <img src={src} alt={alt ?? ""} loading="lazy" className="mx-auto w-full" />
            ) : null,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
