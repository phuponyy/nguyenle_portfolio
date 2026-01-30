import Link from "next/link";
import CounterSection from "./CounterSection";

const AvailableForWork = ({ variant = "default" }) => {
  const isVariant2 = variant === "variant2";

  const content = {
    default: {
      subtitle: "Cùng làm việc cùng tôi!",
      title: "MEDIA & AI SPECIALIST",
      description:
        "Tôi là Nguyên Lê một nhà sáng tạo nội dung số với tư duy đổi mới, chuyên tâm vào việc kết hợp sức mạnh sáng tạo của con người với sự đột phá của AI. Với hơn [Số năm] kinh nghiệm trong lĩnh vực Multimedia, tôi không chỉ tạo ra những hình ảnh hay thước phim, mà tôi kiến tạo những trải nghiệm thương hiệu có sức lan tỏa mạnh mẽ trên mọi nền tảng Social Media.",
      aboutLink: "/about",
      imageSrc: "images/misc/1.jpg",
      counterColor: "color",
    },
    variant2: {
      subtitle: "Available for Work",
      title: (
        <>
          <span className="color-1">Hair</span> and{" "}
          <span className="color-1">Makeup</span> Artist from New York
        </>
      ),
      description:
        "Hi, I'm Selena, a passionate makeup artist based in the heart of New York City. With over 12 years of experience in the beauty industry, I've had the privilege of working with a diverse clientele.",
      aboutLink: "/03_about",
      imageSrc: "03_images/profile_pic_1.jpg",
      counterColor: "color-1",
    },
  };

  const selectedContent = isVariant2 ? content.variant2 : content.default;

  return (
    <div className="container">
      <div className="spacer-double d-lg-none d-sm-block" />
      <div className="row align-items-center g-4 gx-5">
        <div className="col-lg-6">
          <div className="relative">
            <div className="subtitle wow fadeInUp" data-wow-delay=".3s">
              {selectedContent.subtitle}
            </div>
            <h1
              className="lh-1 wow fadeInUp font-light leading-relaxed"
              data-wow-delay=".4s"
            >
              {selectedContent.title}
            </h1>
          </div>
          <p className="lead wow fadeInUp" data-wow-delay=".5s">
            {selectedContent.description}
          </p>
          <div className="spacer-10" />
          <Link
            className="w-150px btn-line wow fadeIn"
            data-wow-delay=".6s"
            href={selectedContent.aboutLink}
          >
            Về Tôi
          </Link>
        </div>
        <div className="col-lg-6">
          <img
            src={selectedContent.imageSrc}
            className="w-100 wow fadeInUp"
            data-wow-delay=".6s"
            alt="image"
          />
        </div>
      </div>
      <div className="spacer-double" />
      <CounterSection color={selectedContent.counterColor} />
    </div>
  );
};

export default AvailableForWork;
