# tyange-blog

Nuxt 4 + Vue 개인 블로그. bun 사용.
`npm`, `yarn`, `pnpm` 명령어 사용 금지.

## 기술 스택
- Nuxt 4 (4.7)
- Vue
- bun
- 백엔드 CMS API는 별도 레포 `../tyange-cms-api`(Rust/poem + sqlite). `tyangeCmsApiBase`로 호출.

## 아키텍처 메모
- **정적 생성 + 브라우저에서 새로 받기** (2026-11-30, 사용자 결정 — Actions 재배포를 기다리기 싫고, Lightsail에 Node 프로세스를 띄우기도 싫어서).
  - `nuxt generate`로 빌드할 때 글마다 HTML을 미리 만든다(SEO·링크 미리보기). 화면이 뜨면 `useLiveData`(`app/composables/useLiveData.ts`)가
    CMS에서 다시 받아 바꾼다. 데이터 호출은 `useCmsApi`(`app/composables/useCmsApi.ts`)가 **CMS API를 직접** 부른다 — 서버(BFF)가 없는 정적 배포라
    `server/api/*`는 지웠다. 새 서버 라우트를 만들어도 배포본에서는 돌지 않는다(빌드 때 prerender되는 것만 남음).
  - 빌드 뒤에 올린 글은 서버 nginx의 `try_files … /200.html` 대체로 SPA로 그린다. 블로그 nginx 설정은 저장소 밖(서버)에 있다.
  - CMS CORS 허용 목록에 `https://blog.tyange.com`이 있어야 한다(tyange-cms-api `main.rs`).
  - `rss.xml`은 tyange-cms-api `src/blog_feed.rs`(`GET /blog/rss.xml`)가 만들고 nginx가 `blog.tyange.com/rss.xml`을 넘긴다. `sitemap.xml`·`robots.txt`는 빌드 때 만든다.
- 블로그에 숨길 태그는 `shared/constants/hidden-tags.ts`의 `HIDDEN_TAGS`(현재 `['lovelog']`), `hasHiddenTag`로 목록/sitemap/개별페이지/prerender 대상에서 필터링. 태그 버튼·개수는 CMS `/tags`가 아니라 보이는 글 목록에서 센다(`countTags`) — `/tags`는 숨김 글·초안까지 센다. 버튼은 general 분류 + `dev` 태그만(`EXTRA_FILTER_TAGS`, 2026-11-30 사용자 결정) — dev 분류 세부 태그(React 등)는 대부분 글 1개라 글 하단 이름표로만 둔다.
  RSS는 cms-api `BLOG_HIDDEN_TAGS`가 따로 거르므로 둘을 함께 고친다.
- 회사 망(TLS 검사 프록시)에서 `bun add`가 `SELF_SIGNED_CERT_IN_CHAIN`이면 키체인 루트를 PEM으로 뽑아 `NODE_EXTRA_CA_CERTS`로 넘긴다
  (`security find-certificate -a -p /Library/Keychains/System.keychain /System/Library/Keychains/SystemRootCertificates.keychain`).
- 글 목록은 CMS `/posts`에서 받아온다(draft 제외). 태그별 좁히기는 클라이언트(`app/pages/index.vue`)에서 처리.

## 현재 상태
- 운영 중
- 2026-06-28: `love` 태그를 `lovelog`로 통합, dev 글 노출로 전환(CMS `exclude` 제거)
