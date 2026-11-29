import Link from "next/link";
import PageImages from "./PageImages";
import { getPage, indexHotspots, projects } from "@/data/site";

const W = 1920;
const H = 1080;
const pct = (v: number, base: number) => `${(v / base) * 100}%`;

/**
 * 목차: 덩굴 그림 위에 잎사귀와 프로젝트명을 링크로 겹친다.
 * 모바일에서는 그림을 넓게 키워 가로로 넘겨 보게 해서, 덩굴 구조를 유지하면서도
 * 글자와 잎을 읽고 누를 수 있게 한다.
 */
export default function IndexSection() {
  return (
    <>
      <div className="index-scroll">
      <div className="index-canvas">
        <PageImages page={getPage("index")} alt="목차: 덩굴로 이어진 네 개의 프로젝트" />
        {projects.map((p) => {
          const { leaf, text } = indexHotspots[p.slug];
          const label = `${p.label} ${p.name}`;
          return (
            <div key={p.slug} className="hotspot-group">
              <Link
                href={`/projects/${p.slug}`}
                className="hotspot hotspot--leaf"
                aria-label={label}
                style={{ left: pct(leaf.x, W), top: pct(leaf.y, H), width: pct(leaf.w, W), height: pct(leaf.h, H) }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={leaf.src} alt="" width={leaf.w} height={leaf.h} loading="lazy" />
              </Link>
              <Link
                href={`/projects/${p.slug}`}
                className="hotspot hotspot--text"
                aria-label={label}
                style={{ left: pct(text.x, W), top: pct(text.y, H), width: pct(text.w, W), height: pct(text.h, H) }}
              />
            </div>
          );
        })}
      </div>
      </div>
      <p className="index-hint" aria-hidden="true">← 옆으로 넘겨 덩굴을 따라가 보세요 →</p>
    </>
  );
}
