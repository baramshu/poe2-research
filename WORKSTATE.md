# 현재 작업 · 2026-12-07 KST

- 완료: 동일 효과 일반 트리 패시브 병합 구현·검수·배포. main, PR #5 병합 37e8202. https://baramshu.github.io/poe2-research/
- 일반 노드 4,722개 → 2,400개 표시. 586개 중복 그룹에서 중복 표시 2,322개 제거. 전체 검색 7,521개 원본 → 5,199개 표시.
- 원장 트리 5,153개와 원본 ID·이름·좌표·연결 보존. 버전·출처·종류·전체 효과 동일할 때만 병합. 효과 없는 630개와 전직은 제외. 번호 검색·연결 이동은 개별 조회.
- 변경 소스: discovery-engine.js 병합, search-result.js 원본 펼침, discovery-ui.js 결과 수, explorer-theme.css 표시. tree-grouping-tests.cjs 추가. 기준·검수: docs/TREE_GROUPING.md.
- 검증: node scripts/run.cjs check 9종 통과·stage-release 완료. 원격 push/PR/main Source checks 성공(main 47693233753), Pages 47693232477 성공.
- 실제 Chrome: 293개 능력치 묶음 펼침·#1140 좌표와 개별 조회·#13828 연결 이동 정상. 390px 펼침 가능·본문 가로 넘침 없음·콘솔 오류 없음. viewport override 해제.
- 공개 배포도 5,199개 결과·트리 2,400개·293개 묶음 및 #1140 상세를 확인. 이번 요청 미완료 없음. 다음 요청 시 관련 소스만 조회.
- 이전 이미지/Superdesign 반응형 배포 완료(PR #3/#4). docs/IMAGE_AUDIT.md, docs/DESIGN_REVIEW.md 참고. 다음 디자인 작업은 .superdesign/resume.json의 저장 초안·선택 문맥을 재사용하고 변경 파일만 incremental refresh.
- 세션 종료 기록만 추가한 후속 문서 커밋의 SHA는 git log -1 --oneline으로 확인한다. 일반 개발에는 Superdesign/외부 패키지 설치 불필요.
