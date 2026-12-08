# 현재 작업 · 2026-12-08 KST

- 작업: 통합 탐색의 전체 효과·조건 아래 관련 빌드·공략 썸네일 연결. main, PR#15 병합d261a2b·구현3731595. 공개 배포 완료.
- 사용자 승인: Superdesign 개선안 PC·모바일 적용·검증·배포. 기존 초안 v6 생성 후 검수된 예시·링크로 v7 직접 교정. .superdesign/resume.json 저장, 초안은 관련 카드 배치 참고이며 나머지는 실제 소스 기준.
- 원장: related_resources 자료13개/관계44개/명시 엔티티 ID54개. Mobalytics7·Maxroll1·InfinityBuilds3·블로그1·YouTube1. 신규출처S820–824. 본문 사용 근거·역할·날짜·버전·이미지 종류 기록.
- 표시: 썸네일+제목·플랫폼/작성자·버전·연결 이유·수정/확인일. 첫2개·다른 플랫폼 우선+더 보기. 1.0 계획/0.5 참고 구분, 조련·구 탄약명·표제1.0/본문0.5 경고.
- 미등록: 엔티티 이름이 채워진 Maxroll/InfinityBuilds/Mobalytics/YouTube/블로그 검색. 사이트 검색과 검수 자료를 구분, 본문/태그 검색 인덱스에는 자료 제목을 섞지 않음.
- 자동: check19종·stage-release·diff 공백 검사 통과. 정확한ID·출처/PoE2·버전/플랫폼 정렬·부분 문자열 오연결·안전 링크/HTML·기존 기능 보존 검사. 0.5 속성 JSON SHA60852a03... 동일.
- 실제 UI: PC/390px 얼음 화살 영상/Maxroll 이미지 로딩·한영 검색·조련 조건부 후보/Infinity 실장비·전체 효과·Enter 더보기·키보드 포커스·미등록 검색·빈 결과/초기화·2/437페이지 확인. 넘침 없음.
- 이미지 실패: CDP에서 Maxroll 썸네일만 차단해 미리보기 없음·제목/링크 보존 확인. 차단/캐시 설정·viewport 복구. 기존 외부 연구 탭 로그와 로컬 오류 구분.
- 절차/파일: docs/RELATED_RESOURCES.md. related-resources.cjs → discovery.cjs → related-resource-view.js/search-result.js, explorer-theme.css. 다음 자료는 updates/ 부분 패치의 related_resources에 명시 ID·원문 관계를 추가.
- 보존: PR#14 공식 패치·한영 전문·0.5원본·594효과 이관 영수증·제작자20명 유지. 전체 최신 트리/단계표·MCP1.0·게임/PoB 실측은 미완료 연구.
- 배포: PR CI47976054765/push47976015815/main CI47976198327/Pages47976197163 모두 성공. 공개 얼음 화살3자료·Maxroll/영상/엔티티 이미지 로딩·Enter 더보기·조련 InfinityBuilds 링크·390px 실제 화면·넘침/JS오류 없음 확인.
- 종료: preview40959 종료·viewport/네트워크 차단/캐시 설정 복구. 공개 CUA4 보존. 구현/배포 미완료 없음. https://baramshu.github.io/poe2-research/
- 후속: 새 자료를 명시 ID·관계 근거로 확대, 1.0 실제 플레이·원문 수정 재검수. 자동 수집 일정 없음.

- 조사만 완료: 쉐도우 시작부/주변 일반 패시브 후보15개·원출처5묶음. `research/poe2-1.0/captures/shadow-start-2026-12-07.research.json`에 효과·링크·영상시각·직업탭 배치 초안 저장(비공개 수집본). 사용자 지시로 패치/원장/HTML/배포 미적용, data.json·report.html 조사 전후 SHA 동일. JSON 구조 검사 통과. 원영상 프레임·정확한 위치/연결/비용·공식1.0 대조 미완료. 후속은 이 파일부터 읽고 잠정 일반 패시브 블록으로 검토; ASC01/ASC02 전직 패시브에 합치지 않음.
