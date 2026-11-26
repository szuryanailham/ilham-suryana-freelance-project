import Link from 'next/link';

const Logo: React.FC = () => {

  return (
    <Link href="/">
      <span className="dark:hidden block text-2xl font-bold text-midnight_text">
        Suryana
      </span>
      <span className="dark:block hidden text-2xl font-bold text-white">
        Suryana
      </span>
    </Link>
  );
};

export default Logo;
