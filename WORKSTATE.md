# 현재 작업 · 2026-12-07 KST

- 완료: 버전별 아이템 속성 검색 구현·10종 검사·실제 UI·Pages 공개 배포. main, PR#7 병합6f9d80e. https://baramshu.github.io/poe2-research/#mod-search
- 사용자 원칙: PoB/MCP 수치는 해당 버전의 신뢰 데이터. 0.5↔1.0 차이를 오류로 취급하지 않으며 버전 간 자동 대체하지 않음. AGENTS.md에 반영.
- 기능: DB 자료 상단/홈 바로가기. 기본1.0 준비 상태, 별도선택0.5 장비접두·접미2585개. 한영·종류·레벨상한·stat_id 필터/12개페이지/원본범위·출처/재시도.
- 원장 mod_search.datasets에 정제 데이터·버전·커밋·파일 해시. scripts/import-mcp-mods.cjs로 고정MCP체크아웃 수집. 1.0계열을 수집하면 기본대상 실제버전 선택. Node만 필요, 실행MCP서버/LLM 불필요.
- 파생공개 mod-search-v0.5.json 533257바이트 지연로딩. package/stage/preview 허용목록·해시 포함. 소스 mod-search{.cjs,-engine.js,-ui.js,-tests.cjs}. 절차 docs/MOD_SEARCH.md.
- 검증: 자동10종 통과·기존 게임필드/이미지/나머지 주장 해시 유지. 향후1.0fixture 새값 선택·0.5혼입차단 확인. 원격push/PR/main CI 성공(main47750679601), Pages47750678625 성공.
- 실제 앱 브라우저: 0.5전체2585, 힘21, 접미+Lv30상한13, 접미+Lv30+화염저항12, 페이지2·상세원본·초기화·빈결과·390px넘침없음. 늦은0.5응답→1.0혼입없음. 파일요청실패/재시도복구 확인. 기존Contagion1개 유지. viewport해제.
- 공개배포: 기본1.0미등록/결과0, 0.5 JSON정상로딩2585개, 화염저항+Lv30(종류전체)14개와정확한범위·출처 확인. 초기화1.0복귀/결과0, 인쇄없음.
- 이번구현 미완료없음. 1.0게임데이터 등록은 MCP원본업데이트 후 다음 갱신 항목. 실제 수치는0.5로만 제공. 다음실행: docs/MOD_SEARCH.md importer→check→실제UI→stage/배포.
- 이전MCP검토 docs/MCP_REVIEW.md, MCP_INTEGRATION.md 및 scripts/mcp-review/도 저장소에 보존. 선택테스트172·실제14호출 기록. 외부vendor/runtime/log는 artifacts무시. 원시자료 전체출력금지.
- 로컬서버90448은 종료 처리. 이전30664는 누락파일실험으로 종료했고preview404처리 보완. 실행중테스트없음.
- 이전배포 PR#6/bf7d141(수집절차/인쇄제거), 이미지/디자인/트리병합 PR#3/#4/#5 유지. 다음디자인 .superdesign/resume.json 재사용.
- 종료문서 후속커밋SHA는 git log -1 --oneline으로 확인. 자동주기수집 없음.
