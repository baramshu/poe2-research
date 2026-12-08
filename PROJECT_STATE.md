# 프로젝트 상태

기준: 2026-12-08 KST. 세션별 결과는 `WORKSTATE.md`, 작업 순서는 `ROADMAP.md`.

국내 제작자: 기존13명+0.5 계열7명, 출처 S812–818. 재현·검수 범위는 [KOREAN_CREATORS.md](docs/KOREAN_CREATORS.md). 16종 검사.

관련 빌드·공략: [RELATED_RESOURCES.md](docs/RELATED_RESOURCES.md). 자료13개·명시ID54개, 통합 탐색 카드의 전체 효과 아래에 썸네일·버전·연결 이유 표시.

전직 전체 노드·클릭 정보창·키워드 설명: [ASCENDANCIES_1_0.md](docs/ASCENDANCIES_1_0.md).

모바일 트리 기본 터치는 페이지 스크롤, 확대 후 명시적 이동 모드만 드래그 허용. 신규3전직 공식 중앙 배치도 공통 SVG 선택·확대·이동으로 표시하며 public_diagrams의 화면 좌표와 게임 트리 좌표를 구분한다.

## 구조와 실행

현재 효과·패치 이력: [CURRENT_EFFECTS.md](docs/CURRENT_EFFECTS.md). effect_review는 기존594개 역사 구성, official_search는 공식1.0 스킬·보조·고유·장비/관련수정1,244문단의 현재 검색 대응. `official-search.cjs` 재현·`effect-view.cjs` 표시 분리. 검사24종. 전문 수집·번역·등록은 [OFFICIAL_PATCH_NOTES.md](docs/OFFICIAL_PATCH_NOTES.md). 읽기 UI·클릭 설명창은 [PATCH_READER.md](docs/PATCH_READER.md).

Node.js 24 권장(22 이상), Git. 외부 패키지 의존성이나 설치 단계는 없다. 저장소 루트에서 `node scripts/run.cjs check` → `node scripts/run.cjs preview`로 재개한다. npm이 있으면 `npm run check`, `npm run preview`도 동일하다. Codex 내장 환경에는 Node만 있고 npm이 PATH에 없을 수 있다.

이 저장소의 Git 객체 형식은 SHA-256이다(`git rev-parse --show-object-format`). CI는 checkout 전에 `git init --object-format=sha256`을 실행한다. 기본 SHA-1 초기화에서는 64자리 커밋을 ref로 오인해 checkout이 실패했다.

| 경로 | 역할 / 필요한 때만 조회 |
| --- | --- |
| `research/poe2-1.0/data.json` | 공개 정보·출처·용어·트리 단일 원장. JSON 파싱으로 필드만 조회 |
| `render.cjs`, `presentation.cjs`, `builder-view.cjs`, `builder-tables.cjs` | 위 연구 폴더의 생성·화면 구성 |
| `discovery.cjs`, `discovery-engine.js`, `discovery-ui.js`, `search-details.cjs`, `search-result.js` | 통합 검색·조건·카드 상세 |
| `ascendancy-tree.{cjs,js}`, `ascendancy-view.cjs`, `ascendancy-panels.cjs`, `ascendancy-release.{cjs,css}` | 전직 이미지6장·공식 변경·0.5.5 그래프·고정 상세 |
| `builder-theme.css`, `builder-ui.js`, `ui.js`, `paging.js` | 테마·탭·필터·양쪽 페이지 이동 |
| `explorer-theme.css`, `presentation-release.json` | 승인된 반응형 디자인과 UI 갱신일(게임 정보 날짜와 별도) |
| `image-state.cjs`, `image-audit.json`, `image-baseline-0.5.json` | 이미지 상태·항목별 전수 결과·0.5 이름 대조. 큰 JSON은 요약만 조회 |
| `fixtures/` | 테스트에 필요한 공개 목록 행·아이콘 대조 자료. 원시 도구 응답 제외 |
| `scripts/` | 전체 검사, 공개 HTML만 제공하는 로컬 서버, 배포 파일 반영 |
| 루트 `index.html`, `uniques.html`, `glossary.html` | 기존 GitHub Pages 배포 파일; staging 명령으로만 교체 |
| `skills/poe2-research/`, `research/mechanics-study/`, `reflection.md` | 조사·기제·빌드 검증 규칙 |

표에서 파일명만 쓴 소스·fixtures는 `research/poe2-1.0/` 아래에 있다. 생성 중간 HTML·site·검사 JSON은 gitignore 대상이다. `npm run build`는 원장 기본 필드를 정규화하므로 빌드 후 원장 diff도 확인한다.

## 기능 보존 기준

- 한영 통합 탐색, 정확한 젬 태그 AND/OR, DB/1.0 프리뷰/공식 0.5.5 트리 구분.
- 검색 카드 내 전체 효과, 별도 기제 분석 8개, 보스/사냥 문맥 구분.
- 주제별 탭, 10/20/50개 페이지, 상하 번호 이동, 필터·날짜·초기화·앵커.
- 기본1.0 적용 전체465노드(기존377유지/49변경/신규7/특수변경1/공개31),0.5.5원본431개 비교,27전직·206키워드, 클릭 상세·확대·드래그·키보드. 1.0 확정 배분 플래너가 아니다.
- 고유·재배 변형·DB 목록, 한영 용어집, 원문 날짜와 출처 접근 수준.

## 원격과 로컬의 출발점

GitHub `baramshu/poe2-research`의 main은 `d511c15`(2026-12-07 01:45 KST). 기존에는 HTML 3개·README·.nojekyll뿐이라 재생성이 불가능했다. 최근 커밋은 기제 중심 재구성 → 이미지 보존 → 통합 검색 → 한영 태그 검색 → 공식 트리/페이지/툴팁 제거 순이다.

PR #1(`003f5f3`)은 전직 확인창의 이전 생성본으로 닫았다. PR #2로 소스·문서 및 이후 한국어·원화·프리뷰 이미지 선택 수정본을 main에 병합했다(기능 배포 `ac790d0`). 이후 세션은 원격 main과 `WORKSTATE.md`를 기준으로 이어간다.

일회성 `import-*`, `update-*`, `finalize-*` 등은 과거 데이터 이관 도구이며 일부는 제외한 원시 captures·로컬 PoB에 의존한다. 일반 개발에서 재실행하지 않는다. 현재 원장으로 빌드·전체 테스트·패키징은 저장소만으로 가능하도록 구성했다.

이미지 전수 대조 결과와 재조사 절차는 `docs/IMAGE_AUDIT.md`. 현재 전체 검사는 22종이며 네트워크 없이 저장된 이미지 검증 영수증도 검사한다.

Superdesign 반응형 개선과 실제 화면 측정은 `docs/DESIGN_REVIEW.md`. 사용자 지시(12/8)로 Superdesign 플러그인·CLI 사용을 중단한다. 과거 승인 디자인 기록만 보존하며 이후 변경은 저장소 코드로 직접 진행한다. 과거 문맥은 재사용한다.

동일 효과 일반 트리 검색 병합 규칙·수치·검수는 `docs/TREE_GROUPING.md`.

수집·갱신 절차는 `docs/RESEARCH_METHOD.md`. 날짜별 부분 패치는 `updates/`, 공개 확인 범위는 원장 `collection_review`와 `collection-review.cjs`에서 생성한다. 인쇄 버튼은 제거했다. 기존 항목 날짜는 실제 재검수한 경우에만 갱신한다.

버전별 아이템 속성 검색은 `docs/MOD_SEARCH.md`. 원장 `mod_search` → `mod-search.cjs` 파생 JSON → `mod-search-engine.js`/`mod-search-ui.js`로 제공한다. Node importer `scripts/import-mcp-mods.cjs`는 외부 체크아웃을 수집할 때만 사용하며 일반 빌드에 외부 MCP/Python은 필요 없다. 공개 자산에 `mod-search-v<version>.json`이 추가됐다. 전체 검사는22종이다.

액트 분석은 원장 `act_guides` → `act-analysis.cjs`/`act-analysis-engine.js`/`act-analysis-ui.js`로 제공한다. 직업·전직·공통 포함·액트·자료 종류·버전별 필터와 영상 시간/스킬 상세 링크. 추가 수집은 `docs/ACT_ANALYSIS.md`, 기제 검문점은 `research/mechanics-study/SHADOW_ACT.md`.

1.0 패치 검수 원장은 `patch_review`, 화면/조작은 `patch-review.cjs`/`patch-review-ui.js`. C22·기존 검색 카드와 연결하며 기존 게임 효과를 덮어쓰지 않는다. 출처·수집·이관 범위는 `docs/PATCH_1_0_REVIEW.md`. 액트 가이드는4개/18구간, 전직 지정/공통과 영상 없는 본문 자료를 구분한다.

공식 대조는 `patch_review.official_review`(14확인범위·공식 별칭·캡처 영수증), `official-release-tests.cjs`. 18패치주제의 공식 일부/번역 근거 필터. `scripts/collect-official-release.cjs`는 별도 네트워크 수집 전용이며 일반 빌드 의존성이 아니다. 용어7/전직명4 정정 전후는 `fixtures/official-corrections-2026-12-07.json`; 보존검사는 이 필드만 복원해 과거 기준 해시와 비교한다.

## 1.0 기준 항목 이관

`patch_review.adoption`은 사용자 지정 기준과 원출처를 구분한다. 실제 항목의 `patch_1_0`은 적용 조항·현재 변경·젬링 추가 퀄리티·범위를 저장한다. 기존594항목 갱신 전후는 `updates/2026-12-07-entity-migration.json`, 적용기는 `apply-entity-migration.cjs`. 재적용은0건이어야 하며 원본과 다른 입력은 거부한다. `image-audit-tests.cjs`는 이관 승인 항목만 복원하고 이전 기준 해시를 검증한다.

검색의 release 범위는1.0 적용 항목이다. 기존7521개+신규10개 검색 원본과5153개 트리 원본을 유지한다. 효과 버전이 달라진 노드와 미기재 대체 효과는 과거 동일효과 그룹에 병합하지 않는다. `mod-search-v1.0.json`은 패치 명시13값만,0.5 JSON은2585개 원본 그대로다. 신규 전체 트리·전체 속성표는 별도 데이터가 필요하다.
