"use client";
import Link from "next/link";

const Header = ({
  activePage,
  menus = [
    { id: 1, href: "/", text: "Trang Chủ" },
    { id: 2, href: "/about", text: "Về Tôi" },
    { id: 3, href: "/services", text: "Dịch Vụ" },
    { id: 4, href: "/works", text: "Sản Phẩm" },
    // { id: 5, href: "/blog", text: "Bài Viết" },
    { id: 6, href: "/contact", text: "Liên Hệ" },
  ],
  extraClass = "",
}) => {
  return (
    <div className={`d-menu-1 wow ${extraClass}`} data-wow-delay=".3s">
      <ul>
        {menus.map((item, index) => (
          <li
            key={index}
            className={`${activePage == item.id ? "active" : ""} menu-item-${
              item.id
            }`}
          >
            <Link href={item.href}>
              {activePage ===
              (item.href === "/" ? "home" : item.href.slice(1)) ? (
                <span>{item.href === "/" ? "Home" : activePage}</span>
              ) : (
                item.text
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Header;
