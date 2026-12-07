# 현재 작업 · 2026-12-07 KST

- 진행: 버전별 아이템 속성 검색 구현·10종 검사·실제 UI 검수 완료. 브랜치 feature/versioned-mod-search. 다음 push → PR CI → 병합 → Pages/공개 JSON 로딩 확인.
- 사용자 원칙: PoB/MCP 수치는 해당 버전의 신뢰 데이터로 취급. 0.5↔1.0 차이를 오류로 취급하지 않으며 버전 간 자동 대체하지 않음. AGENTS.md에 반영.
- 기능: DB 자료 상단/홈 바로가기. 기본1.0 준비 상태, 별도선택0.5 장비접두·접미2585개. 한영·종류·레벨상한·stat_id 필터/12개페이지/원본범위·출처/재시도.
- 원장 mod_search.datasets에 정제 데이터·버전·커밋·파일 해시. scripts/import-mcp-mods.cjs로 고정MCP체크아웃 수집. 1.0계열을 수집하면 기본대상 실제버전 선택. Node만 필요, 실행서버/LLM 불필요.
- 파생공개 mod-search-v0.5.json 533257바이트 지연로딩. package/stage/preview 허용목록·해시 포함. 새 모듈 mod-search{.cjs,-engine.js,-ui.js,-tests.cjs}. 절차 docs/MOD_SEARCH.md.
- 자동검사10종 통과. 기존 게임필드·이미지·나머지 주장 해시 유지. 향후1.0fixture가 새값을 선택하고0.5자동혼입 차단하는 검사 포함. stage-release 완료.
- 실제 앱 브라우저: 0.5전체2585, 힘21, 접미+Lv30상한13, 화염저항12, 페이지2·상세원본·초기화·빈결과·390px가로넘침없음. 늦은0.5응답→1.0혼입없음. 파일요청실패/재시도복구 확인. 기존Contagion1개 유지. viewport해제.
- 1.0게임 데이터는 아직 외부원본 미등록. 구현 미완료가 아니라 다음 데이터 갱신 항목. 실제 수치는0.5로만 제공.
- 로컬서버90448실행중. 이전30664는 누락파일실험으로 종료; preview404처리 보완. 배포 후90448종료.
- 이전MCP검토 docs/MCP_REVIEW.md, MCP_INTEGRATION.md 및 scripts/mcp-review/도 이번브랜치에 함께 보존 예정. 원시vendor/runtime/log는artifacts무시, 외부서버14호출·172선택테스트 기록만 요약.
- 직전배포 PR#6/bf7d141. 이번배포 상태는 아직미확인. 다음디자인 .superdesign/resume.json 재사용. 큰 원장/HTML/외부JSON 전체출력금지.
