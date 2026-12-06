# 현재 작업 · 2026-12-07 KST

- 진행: 일반 트리 패시브 동일 효과 병합 구현·9종 검사·실제 UI 검수 완료. 브랜치 search/merge-passive-effects. 다음은 push → PR CI → main 병합 → Pages 및 공개 화면 확인.
- 일반 노드 4,722개 → 2,400개 표시. 중복 표시 2,322개 제거, 586개 중복 그룹. 전체 검색 7,521개 원본 → 5,199개 표시.
- 원장 트리 5,153개와 원본 ID·좌표·연결 보존. 버전·종류·출처·전체 효과 동일할 때만 병합. 효과 없는 630개와 전직은 제외.
- 개별 번호 검색과 연결 이동 유지. docs/TREE_GROUPING.md에 기준과 검수 기록.
- node scripts/run.cjs check 9종 통과, stage-release 완료. Chrome 293개 묶음 펼침·#1140 개별 조회·#13828 연결 이동·390px 가로 넘침 없음·콘솔 오류 없음.
- 로컬 서버 세션 88217 실행 중. 배포 완료 뒤 종료.
- 이전 이미지·Superdesign 반응형 배포 완료(PR #3/#4). docs/IMAGE_AUDIT.md, docs/DESIGN_REVIEW.md 참고.
- 다음 디자인 작업은 .superdesign/resume.json의 저장 초안·선택 문맥을 재사용하고 변경 파일만 incremental refresh. 일반 개발에는 Superdesign 불필요.
