# 현재 작업 · 2026-12-07 KST

- 목적: 다른 빌더 스타터 조사 중 사용자의1.0 패치 요청을 우선 반영. feature/more-act-starters, 검증 완료·배포 진행 중.
- 패치: PoE2DB /us/Version_1.0.0 최신 전문 확보. 텐센트 중국 패치 번역이라고 명시. 검색 도구는 과거 인터뷰 본문 반환했으므로 브라우저/공개HTML 직접 대조. S787 게시·수정일 미확인; GGG/카카오 전체 노트·중국 원문 직접 대조 미완료.
- 원장 patch_review17주제+기존C22 상태정정+S788–790, collection_review 갱신. 기존 효과/이미지/트리/0.5MCP 수치 보존.0.5와1.0 수치 신뢰를 혼동하지 않음.
- 화면: 패치 탭 상단 검색/분류/빈결과/초기화. 홈·관련 통합검색/항목행·별도고유 페이지에서 패치 링크. 신규 이름 자동 병합 없음. 필터로 숨긴 항목의 링크 이동 조건해제 수정.
- 액트: 기존ACT001 유지+ACT002 Fubgun 데드아이6구간/ACT003 BigDaddy 위치헌터석궁4구간/ACT004 FGKorbyn21 듀얼리스트공통4구간. 총4가이드18구간. 모든가이드 패치영향 연결. 영상미검수·후반액트미지정·WIP 범위 표시.
- 기제: 독3초/꿰뚫기20 생성-추출분리/동결소비/저격·보조배율/석궁재장전·단계/토템비용/깃발영광/조련확률화. 문헌분석이며 자체 게임·PoB 실행 없음.
- 검증: node scripts/run.cjs check12종 통과, stage-release 일치. 기존 원장 변경은 sources/claims(C22만)/changelog/collection_review/act_guides와새patch_review. 효과·이미지·트리/0.5JSON해시 보존검사통과.
- 실제UI:1280/390px, 패치17/Snipe1/보조분류1/빈결과·리셋, 숨긴항목 내부링크 복구, Snipe검색→패치, 전직공통범위, Act5 세구간, 독립uniques 조련→P1013. 가로넘침·콘솔오류없음. viewport해제.
- 기록: docs/PATCH_1_0_REVIEW.md, docs/ACT_ANALYSIS.md, 기제C11 research/mechanics-study/PATCH_1_0.md. 원시HTML/섹션은artifacts/patch-1.0 무시·비공개. Lazy Exile은 후보열람뿐 이번추가제외.
- 남음: commit/push/PR·CI/main·Pages·공개UI 확인 뒤 실제결과로 종료기록 갱신. preview74113 실행중.
- 다음조사: 국제판·중국원문조항 비교→최종1.0 트리/개별효과/속성데이터→게임·PoB 검증. 신규직업 원본액트영상·댓글 추가. 자동주기 없음.
- 이전완료: PR#8 Shadow 탭; 버전별 속성 검색 docs/MOD_SEARCH.md, Superdesign .superdesign/resume.json.
