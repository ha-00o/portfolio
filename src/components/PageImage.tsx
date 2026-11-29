import type { Slice } from "@/data/site";

/**
 * PDF에서 변환한 한 조각.
 * - AVIF 우선, 안 되면 WebP (화면 너비에 따라 1440px / 2880px 중 골라 받음)
 * - width/height 를 미리 알려 줘서 로딩 중에도 자리가 잡혀 있다(레이아웃 밀림 방지)
 * - priority 인 조각(첫 화면)은 바로, 나머지는 화면 가까이 왔을 때 불러온다
 */
export default function PageImage({
  slice,
  alt,
  priority = false,
}: {
  slice: Slice;
  alt: string;
  priority?: boolean;
}) {
  // ?v= 는 이미지 내용이 바뀌면 같이 바뀌어서, 브라우저가 저장해 둔 옛날 그림 대신 새 그림을 받게 한다
  const url = (w: number, ext: string) => `${slice.src}-${w}.${ext}?v=${slice.v}`;
  const set = (ext: string) => `${url(1440, ext)} 1440w, ${url(2880, ext)} 2880w`;
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes="100vw" />
      <source type="image/webp" srcSet={set("webp")} sizes="100vw" />
      <img
        className="page-img"
        src={url(1440, "webp")}
        width={slice.w}
        height={slice.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
      />
    </picture>
  );
}
