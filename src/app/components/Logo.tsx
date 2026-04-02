import imgImage1 from "../../assets/logo.png";

export function Logo({ className = "size-[129px] object-cover" }: { className?: string }) {
  return <img alt="СНО СибАДИ" className={className} src={imgImage1} />;
}

export { imgImage1 as logoImage };