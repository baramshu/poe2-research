# 현재 작업 · 2026-12-08 KST

- 작업: 패치 공개 정보 읽기 개선. main, PR#17 병합06696d0·구현90d7d57. 공개 배포 완료.
- 사용자 요청: 반복 자동번역/미검수·문단 번호 표시 제거, 한글 아래 영문 원문 기본 표시, 문단 단위 분절 완화. 검수 상태/원문/번역/ID는 원장 그대로 보존. 원장 변경 없음.
- 구현: patch-note-layout.js는 원문 순서·계층에 따라 같은 고유 아이템 하위 변경/연속 동명 스킬을 묶음. patch-notes.js 한영 기본·초기화, 검색 시 묶음 유지, 항목 수 표시, 넓은 읽기 폭·연한 원문·반복 테두리 제거. 핵심 변경 카드도 Ko 아래 En.
- 수정: 목차/전문 링크의 기존 history.replaceState가 hashchange를 발생시키지 않는 문제 해결. 클릭 이벤트로 대상 구간을 열고 이동. 빈 원문 블록은 앵커만 보존.
- 자동: check20종 통과. 원문 전체 블록 순서/누락·언어 순서·묶음 경계·검색 문맥·배지 부재·목차 클릭 검사. verify.cjs는 script 본문 템플릿을 실제 DOM ID로 잘못 검사하던 부분 정정.
- UI: PC/390px Nightscale1묶음4문장, 각 한글 아래 원문·검수 배지 없음, Snipe검색·영문 전환/한영 초기화·O0542 직접링크·목차 전직 열기·주제 카드 전문 이동 확인. 가로 넘침/로컬JS오류 없음. viewport복구. preview76838 종료.
- 디자인: Superdesign 직접 명시 수정·생성 크레딧 없음. 읽기 예시35ed1add-851a-4b32-940d-f1a9b7788ec9 v1. 실제 렌더러 표본 HTML1개만 전송, .superdesign/resume.json patch-fulltext에 재개 문맥 저장.
- 이전 버튼 재현: 사용자는 공개 root/#pane-summary 구화면을 첨부. 현재 열린 두 탭/공개 root/index.html/캐시우회 모두 검색 버튼 없음. 응답 SHA fa3b094b... 동일, max-age600. 해시 탭 이동만으로 새 문서를 받지 않음. Scrap Collector 동일카드에서 부재 확인·캐시우회 링크 전달.
- 보존: PR#16 외부 검색 제거·13관련자료/54엔티티·공식1.0 전문·0.5원본·594효과·제작자20명. 외부 검색 재도입 금지.
- 배포: stage-release 통과. PR CI47979699890/push47979658364/main CI47979831517/Pages47979829760 모두 성공. 공개 Nightscale1묶음4문장·Ko/En 순서·배지 없음·목차 열림·390px·오류/넘침 없음 재확인.
- 종료: 구현/배포 미완료 없음. 캐시우회 공개 https://baramshu.github.io/poe2-research/?v=20261208-reader-90d7d57#patch-fulltext · CUA4 보존·viewport복구. 다음은 검수된 관련 자료/기존 연구 부채 보완. 절차 docs/OFFICIAL_PATCH_NOTES.md, docs/RELATED_RESOURCES.md.
- 미완료 연구: 공식 미대응17조항·최신 트리/속성/단계표·게임/PoB 실측. 자동 수집 일정 없음.

- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. `research/poe2-1.0/captures/shadow-start-2026-12-07.research.json`에 효과·링크·영상시각·직업탭 배치 초안 저장(비공개 수집본). 사용자 지시로 패치/원장/HTML/배포 미적용, data.json·report.html 조사 전후 SHA 동일. JSON 구조 검사 통과. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 잠정 일반 패시브 블록으로 검토; ASC01/ASC02 전직 패시브에 합치지 않음.
