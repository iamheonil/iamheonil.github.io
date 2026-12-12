# iamheonil.github.io

Java 백엔드 개발자 김헌일의 포트폴리오 사이트입니다. → https://iamheonil.github.io

## 구성

| 파일 | 하는 일 |
|---|---|
| `index.html` | 첫 화면: 소개 → 개인 프로젝트 → 경력 → 기술 → 학력 → 다음에 하고 싶은 일 |
| `_cases/*.md` | 사례 페이지. front matter의 `order`(목록 순서), `summary`, `tldr`, `metrics`(막대그래프)를 레이아웃이 그림 |
| `_layouts/default.html` | 공통 머리말(메타·CSP·og), 상단 메뉴, 푸터 |
| `_layouts/case.html` | 사례 페이지 틀. 개인 프로젝트면 "개인 프로젝트로", 아니면 "경력으로" 돌아감 |
| `_includes/metric.html` | 전/후 막대그래프 |
| `assets/style.css` | 라이트/다크, 모바일, 인쇄 스타일 |
| `assets/site.js` | 다크 모드 전환 버튼 |
| `assets/cases/` | 사례 이미지 (WebP) |
| `assets/og.png` | 링크 공유 미리보기 이미지 (1200×630) |
| `404.html`, `robots.txt` | 없는 주소 안내, 검색 엔진 안내 (`sitemap.xml`은 jekyll-sitemap이 만듦) |

Jekyll(GitHub Pages 기본 빌드)만 쓰고, 별도 빌드 도구나 프레임워크는 없습니다. 글꼴은 Pretendard(CDN, 쓰는 글자만 받는 subset)입니다.

## 미리보기

```bash
gem install jekyll kramdown-parser-gfm jekyll-sitemap
jekyll serve      # http://localhost:4000
```

## 고칠 때 지키는 것

- 숫자와 사실은 이력서 저장소의 경험 뱅크(`docs/experience-bank.md`)에 근거가 있는 것만 씁니다. 추정은 "약", 직접 잰 값은 "실측"으로 구분합니다.
- 공개 사이트라 아직 고치지 않은 보안 약점은 쓰지 않습니다. 고친 것만 씁니다.
- 같은 내용을 한 페이지에 두 번 쓰지 않습니다. 자세한 한계와 단서는 사례 페이지에 둡니다.
- 문장은 사람이 말하듯 쉽게 씁니다.
- 인라인 `<script>`를 새로 넣으면 `default.html`의 CSP 해시도 바꿔야 합니다. 스크립트는 되도록 `assets/site.js`에 넣습니다.
- 이미지는 WebP로 넣고 `{: loading="lazy" width="" height=""}`로 크기를 적습니다.
