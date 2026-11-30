# tyange-blog

> 🚀 [https://blog.tyange.com](https://blog.tyange.com)

제 블로그입니다.

(똥글 주의)

with Nuxt & Tailwind CSS & DaisyUI & Nuxt-MDC & Pinia

## 동작 방식

- `bun run generate`로 정적 사이트를 만든다. 빌드할 때 CMS API(`NUXT_PUBLIC_TYANGE_CMS_API_BASE`)에서 글을 받아 글마다 HTML을 미리 만든다(검색엔진·링크 미리보기용).
- 화면이 뜬 뒤 브라우저가 CMS API에서 목록·글·태그를 다시 받아 바꾼다. 그래서 **글을 올리거나 고쳐도 다시 빌드하지 않아도 바로 보인다.**
- 빌드 뒤에 올린 글은 HTML 파일이 없으므로 nginx가 `200.html`(SPA 대체 페이지)을 주고 브라우저가 그린다.
- `rss.xml`은 CMS API(`/blog/rss.xml`)가 요청 때마다 만들고 nginx가 넘겨 준다. `sitemap.xml`은 빌드 때 만든다.

## 배포

`master`에 푸시하면 GitHub Actions가 빌드해서 Lightsail nginx 루트에 `.output/public`을 올리고 nginx를 reload한다.
글만 바뀌었을 때는 배포할 필요가 없다. 새 글의 미리 만든 HTML·sitemap이 필요하면 Actions의 `workflow_dispatch`로 수동 실행한다.
