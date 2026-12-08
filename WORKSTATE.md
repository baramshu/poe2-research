# 현재 작업 · 2026-12-09 KST

- 구현·검증 완료/배포 진행: feat/patch-reading-reference, base main f630ddb. 사용자 POE2WAY/patch-notes/1.0.0 참고(목차/유형/전후수치/클릭설명). UI 참고만 하며 해당 사이트 요약·수치·분류를 공식원장으로 수입하지 않음. Superdesign 금지.
- 화면: 고정 검색/유형/PC목차·모바일분류,1374의미항목/22분류(안내포함) 기본전개, 한글아래영문. 명시 previous 값만 보조비교. 확인한 buff/nerf 외에는 보수적으로 변경 분류. 기존 주제별/주장원장 접힘 보존·직접링크유지.
- 클릭: discovery/asc config 재사용, 엔티티·206키워드·부여효과·출처·명시관련자료를 dialog로. 공식 전체이미지6장 노드/설명상자/키워드/스킬 클릭, 크게보기·이전다음/닫기/Escape/초점복귀. 작은 영역 대신 이름으로 고르는 선택 메뉴 제공. 기존직업트리·모바일밀림수정 보존.
- 모듈: patch-reader-data.cjs/patch-reading.js/patch-note-details.js/patch-reading.css,patch-notes cjs/js·presentation·builder-view. docs/PATCH_READER.md 상세. data.json 효과/번역/ID/검수·과거영수증 변경 없음. presentation-release v13 실제UI시각 별도.
- 검증: check23 PASS+확대/선택메뉴 회귀 PASS. 원문/문장부호·JSliteral 보존/6이미지 전체참조/중독4초/modal이전다음·초점. HTML replace의 $&가 JS정규식을 바꾸던 잠재오류를 콜백삽입으로 수정·실제번들문자열회귀추가.
- 실제PC/390: 본문텍스트1750개 한영각각 원문일치/불일치0·6이미지.30→40+면역전체모달,Killstreak/13순회,유형+검색교집합/빈결과/초기화/언어,필터중전직탭→O0684직접이동복구.모바일선택메뉴11/13→12/13·크게보기→노드·Escape/초점복귀·가로넘침없음. 물리iPhone/Safari미수행. 로컬초기오류로그는 수정전누적, 공개 fresh콘솔검수 남음.
- preview session5731 port4173(승인실행), IABbrowser2 로컬탭4/참고탭3, viewport복구/CUA활동닫힘. 환경KST12/9, 게임정보확인일12/8 임의갱신안함.
- 다음: stage-release→선택commit/push→PR21 CI/merge/Pages→공개fresh PC/390확인→본기록덮어쓰기/preview종료. 아직이번commit/배포전. 이전정상PR20(1671eb2,ddeb3a1)·docs f630ddb.
- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. research/poe2-1.0/captures/shadow-start-2026-12-07.research.json에 효과·링크·영상시각·배치초안 저장(비공개). 사용자 지시로 패치/원장/HTML/배포 미적용. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 일반 패시브 블록으로 검토; ASC01/ASC02 전직에 합치지 않음.
