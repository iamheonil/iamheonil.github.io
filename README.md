# iamheonil.github.io

Java 백엔드 개발자 김헌일의 포트폴리오 사이트입니다. → https://iamheonil.github.io

## 구성

| 파일 | 하는 일 |
|---|---|
| `index.html` | 첫 화면: 소개 → 개인 프로젝트 → 경력 → 기술 → 학력 → 다음에 하고 싶은 일 |
| `_cases/*.md` | 사례 페이지. front matter의 `order`(목록 순서), `summary`, `tldr`, `metrics`(막대그래프), `link`(맨 위 버튼), `shots`(실제 화면)를 레이아웃이 그림 |
| `_layouts/default.html` | 공통 머리말(메타·CSP·og), 상단 메뉴, 푸터 |
| `_layouts/case.html` | 사례 페이지 틀. 개인 프로젝트면 "개인 프로젝트로", 아니면 "경력으로" 돌아감 |
| `_includes/metric.html` | 전/후 막대그래프 |
| `_includes/chip.html` | 기술 칩. 사례 `stack`과 이름을 맞춰 그 기술을 쓴 사례를 연결 (링크 이름은 사례의 `short`) |
| `assets/style.css` | 라이트/다크, 모바일, 인쇄 스타일 |
| `assets/site.js` | 다크 모드 전환, 그림 크게 보기, 기술 칩 → 사례 링크, 메뉴 현재 위치, 전/후 막대 움직임, 인쇄할 때 접은 내용 펼치기 |
| `assets/demos.js`, `_includes/demo-*.html` | 사례 본문의 눌러 보는 그림 (Kafka, 캐시, 리뷰 에이전트, 지원서 본인 확인). front matter에 `demos: true`인 사례만 받음 |
| `_includes/hero-code.html` | 첫 화면 터미널 그림 ([Hairline](https://github.com/lucasmarkes/hairline)을 바탕으로 만듦, MIT). 움직임은 CSS만 씀 |
| `assets/cases/` | 사례 이미지 (WebP) |
| `assets/og.png` | 링크 공유 미리보기 이미지 (1200×630) |
| `404.html`, `robots.txt` | 없는 주소 안내, 검색 엔진 안내 (`sitemap.xml`은 jekyll-sitemap이 만듦) |

Jekyll(GitHub Pages 기본 빌드)만 쓰고, 별도 빌드 도구나 프레임워크는 없습니다. 글꼴은 Pretendard(CDN, 쓰는 글자만 받는 subset)입니다.

## 미리보기

```bash
gem install jekyll kramdown-parser-gfm jekyll-sitemap
jekyll serve      # http://localhost:4000
```
