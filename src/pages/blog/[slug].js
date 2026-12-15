import React from "react";
import fs from "fs/promises";
import path from "path";
import grayMatter from "gray-matter";
import ReactMarkdown from "react-markdown";
import '../../app/globals.css';
import Footer from '../../Sections/PortfolioFooter';
import { FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import TopBar from '../../Components/TopBar';
import Image from 'next/image';
import { fontVariables } from '../../lib/fonts';

const markdownComponents = {
  h2: ({ node, ...props }) => (
    <h2 className="font-display text-[28px] font-medium tracking-[-0.02em] text-paper pt-4" {...props} />
  ),
  h3: ({ node, ...props }) => (
    <h3 className="font-display text-xl font-medium text-paper" {...props} />
  ),
  p: ({ node, ...props }) => <p {...props} />,
  strong: ({ node, ...props }) => <strong className="text-paper font-semibold" {...props} />,
  ul: ({ node, ordered, ...props }) => (
    <ul className="list-disc marker:text-signal space-y-2" {...props} />
  ),
  li: ({ node, ...props }) => <li className="ml-6 pl-1" {...props} />,
  a: ({ node, ...props }) => (
    <a className="text-paper underline underline-offset-4 decoration-signal" target="_blank" rel="noopener noreferrer" {...props} />
  ),
  code: ({ node, ...props }) => (
    <code className="font-mono text-[0.9em] text-paper bg-surface border border-line rounded px-1.5 py-0.5" {...props} />
  ),
  img: ({ src, alt }) => (
    <Image
      src={src}
      alt={alt}
      width={1240}
      height={920}
      unoptimized={src.endsWith(".gif")}
      className="w-full h-auto rounded-[14px] border border-line"
    />
  ),
};

const BlogPost = ({ frontmatter, content }) => {
  const paragraphs = content.split("\n\n");

  return (
    <div className={`${fontVariables} font-sans`}>
      <main className="max-w-[1040px] mx-auto px-6 pb-24">
        <TopBar />
        <Link href="/portfolio" className="inline-flex items-center gap-2 mt-12 font-mono text-xs uppercase tracking-[0.04em] text-muted hover:text-paper transition-colors">
          <FiArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>
        <h1 className="mt-8 font-display font-medium text-5xl lg:text-7xl tracking-[-0.035em] leading-[1.02]">
          {frontmatter.title}
        </h1>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.04em] text-muted">{frontmatter.date}</p>
        <div className="mt-10 h-[280px] lg:h-[420px] overflow-hidden rounded-[14px] border border-line relative bg-surface">
          <Image
            src={frontmatter.image}
            alt={`${frontmatter.title} cover`}
            className="object-cover object-top"
            fill
            quality={100}
            priority
          />
        </div>

        <article className="max-w-[680px] mt-14 text-lg leading-relaxed text-body space-y-7">
          {paragraphs.map((paragraph, index) => (
            <ReactMarkdown key={index} components={markdownComponents}>
              {paragraph}
            </ReactMarkdown>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export async function getStaticPaths() {
  const postsDirectory = path.join(process.cwd(), "src", "posts");
  const filenames = await fs.readdir(postsDirectory);
  const paths = filenames.map((filename) => ({
    params: { slug: filename.replace(/\.md$/, "") },
  }));

  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const { slug } = params;
  const filePath = path.join(process.cwd(), "src", "posts", `${slug}.md`);
  const fileContents = await fs.readFile(filePath, "utf8");
  const { data, content } = grayMatter(fileContents);

  return {
    props: {
      frontmatter: {
        ...data,
        date: data.date.toString(),
      },
      content,
    },
  };
}

export default BlogPost;
