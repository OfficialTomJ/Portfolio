import Link from "next/link";

type LinkBoxProps = {
  title: string;
  href: string;
};

const LinkBox: React.FC<LinkBoxProps> = ({ title, href }) => {
  return (
    <Link
      href={href}
      className="block w-full mb-4 rounded-full border border-line-strong bg-surface px-5 py-5 text-center font-medium text-paper transition-colors hover:border-signal"
    >
      {title}
    </Link>
  );
};

export default LinkBox;
