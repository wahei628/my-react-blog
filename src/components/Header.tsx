import { Link } from "react-router";

const Header = () => {
  return (
    <>
      <div className="bg-[#333] p-4 justify-between flex font-bold">
        <Link className="text-white" to="/">
          Blog
        </Link>

        <Link className="text-white" to="/contact">
          お問い合わせ
        </Link>
      </div>
    </>
  );
};

export default Header;
