# LLM 없는 poe2-mcp 활용 분석

확인일: 2026-12-07 KST. 대상은 HivemindOverlord/poe2-mcp의 고정 커밋 `6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9`. 사전 정적 검토는 `MCP_REVIEW.md`, 재현 절차/요약은 `scripts/mcp-review/`.

후속 결정: 사용자는 PoB/MCP 수치를 신뢰하며 0.5↔1.0 차이를 버전 차이로 취급하도록 지정했다. 이에 따라 버전별 아이템 속성 검색을 구현했다(`MOD_SEARCH.md`). 아래 차이 수치는 버전 대응을 위한 관찰이며 데이터 전반의 신뢰도 점수가 아니다. 보조 조합 판정/누락 파일 같은 도구 동작 문제와 수치 출처의 신뢰성도 구분한다.

판단: **서버 전체를 현재 웹사이트에 연결하기보다, 검증된 데이터 처리 기능부터 유지보수용 CLI에 선별 도입한다.** LLM은 필요 없다. 현재 GitHub Pages와 의존성 없는 Node 빌드에는 Python 서버 실행 환경이 없으므로, 정적 추출 JSON을 검수한 뒤 기존 생성기에 공급하는 방식이 우선이다.

## 실제 검증과 한계

| 확인 | 결과 / 의미 |
| --- | --- |
| LLM 없는 서버 | AI=false, API 키 없는 제한 환경으로 초기화 → MCP initialize/list_tools/call_tool stdio 왕복. 46개 도구 노출 확인. 모델 호출 없음 |
| 선택한 외부 테스트 | 94 + 78 = 172개 통과. Python3.12.10. 이 테스트는 구현 회귀 확인이며 게임 기제 전체의 정확성을 증명하지 않음 |
| 실제 도구 14개 호출 사례 | PoB XML 해석, 젬/패시브/기반 아이템/스탯 검색, 제약 검사, 계산 등 프로토콜 오류 0. 응답 내용에 실패/오판정이 있어 ‘14개 기능 정상’으로 표현하지 않음 |
| 계산 입력 fixture | 고정 피해100 × 증가2 × 증폭1.5 × 시전1.2 = DPS360 응답. 조건부 피해·공격·발동·샷건·스냅샷·실제 보스 성능 검증은 아님 |
| PoB XML | 직업·전직·젬·레벨·할당 노드 파싱. stats에는 ‘PoB engine 또는 character API 계산 필요’ 안내. XML 가져오기만으로 재계산하지 않음 |
| 실제 PoB | 실행·애드온 설치·빌드 변경 미실시. 브리지는 모의 TCP 왕복/가짜 디렉터리 테스트만 통과 |
| 외부 API | poe.ninja·거래·OAuth 미검수. 자식 네트워크 차단. health_check의 거래 비활성 Critical은 이번 설정에 따른 상태이며 전체 서버 실패로 해석하지 않음 |

## 발견한 채택 차단 사항

1. **원장 대체 불가:** 데이터 manifest가 patch0.5/r12다. 실제 패시브 조회도 `Internal Layer`를 50%로 반환했으나 우리 공식0.5.5 원장에는 100%다. 정확한 이름/번호 일치가 버전 일치를 보장하지 않는다.
2. **두 트리 자료를 구분:** canonical tree.json 9,605개를 내부 node_id로 우리5,153개와 대조하면 공통4,876개, 전체 효과 문구 일치3,180개, 차이/누락1,696개(효과 누락602개)다. 실제 PassiveTreeResolver가 쓰는 PSG 자료는4,975개이며 hash 공통4,953개 중 효과 일치3,837개, 차이/누락1,116개(효과 누락585개), 우리 노드 미대응200개다. 줄바꿈·유니코드·공백·효과 순서를 정규화한 텍스트 비교이며 의미 동등성 판정이 아니다. 미사용 데이터/버전/표기 차이가 섞이므로 이를 전부 게임 수치 오류로 세지 않는다.
3. **젬 검사 불완전:** 존재하지 않는 `ReviewMissingSupport`도 Valid combination으로 응답했다. 같은 Wildfire 두 개 입력도 허용했다. 이 도구의 valid는 제한적인 이름 기반 충돌 검사가 통과했다는 의미로만 써야 한다. 소스의 legacy PoE1 이름 규칙도 우리 정책과 별도로 걸러야 한다.
4. **속성 도구마다 데이터 경로가 다름:** search_mods_by_stat은 canonical mods/stats 파일로 정상 조회했지만 get_available_mods는 존재하지 않는 옛 `poe2_mods_extracted.json` 오류를 반환했다. 이때 MCP isError는 false다. 구조화된 성공/실패·누락 판정을 감싸는 어댑터가 필요하다.
5. **출력 계약 보완 필요:** 많은 도구가 Markdown 텍스트를 반환한다. 일부 구현의 pagination/format 옵션이 MCP 스키마에 빠져 있다. 웹에서 문자열을 파싱하기보다 내부 provider/parser가 반환하는 JSON에 고정된 우리 스키마를 적용하는 편이 낫다.

## 프로젝트 활용 우선순위

| 우선순위 | 사용자/개발 기능 | 연결할 곳 | 채택 조건 |
| --- | --- | --- | --- |
| 1 | 버전별 데이터 차이 검수 | 원장 반영 전 검수 CLI, 검수 기록 탭 | stat_id/node_id + 출처 커밋/게임 버전으로 대응. 추가·삭제·수치 차이를 후보로 기록하고 검수 후 부분 패치. MCP 출력을 자동 확정하지 않음 |
| 2 | 아이템 속성 사전 | DB 자료·통합 탐색에 ‘힘을 주는 속성/티어’ 같은 조회 | 실제 조회한 canonical mods/stats만 추출. generation/domain/요구레벨/부착 조건 구분, PoE2DB 한국어 대응. get_available_mods/전체 제작 가능 판정은 수정·검증 전 제외 |
| 3 | PoB 파일 구성 확인 | 별도 ‘빌드 가져오기’에서 젬·장비·노드를 기존 카드에 연결 | parser의 순수 기능만 이용. 게임 버전·무기 세트·지원 조건 보존. 노드 경로와 포인트는 우리 해당 버전 공식 그래프 사용. 계산 전에는 DPS를 검증값으로 표시하지 않음 |
| 4 | 개인용 PoB 비교 실험 | 로컬 검수 도구, 메커니즘 문서의 계산 근거 | 실제 PoB2와 동일 빌드·조건으로 출력 비교 후 로컬 companion/worker 운영. 변경 전후 파일/엔진 버전/조건/결과 저장. 공개 Pages에서 이용자 PC의 PoB에 직접 접근하지 않음 |
| 보류 | 자동 추천·최적 빌드·보조 조합 확정·보스 등급 판정 | 공개 사용자 기능 | 이름 규칙·고정 임계값·제한적 계산으로 확정하지 않음. 스냅샷/샷건/운용 실측은 별도 절차 |

현재 통합 검색과 트리 중복 병합은 자체 구현으로 이미 제공한다. 이를 MCP 검색으로 교체할 이점은 작다. 경로 탐색은 알고리즘을 참고하되, 병합 카드의 대표 노드 대신 원본 node hash와 해당 버전 그래프를 사용해야 한다.

## 권장 연결 방식

```text
고정된 외부 소스/데이터 → 로컬 CLI 또는 선택 도구만 MCP 호출
 → 우리 JSON 스키마·버전/PoE1 경계 검사 → 검수 후보·차이 보고서
 → 승인된 항목만 data.json 부분 패치 → 기존 검사/HTML 생성/Pages 배포
```

LLM을 사용하지 않으면 MCP는 선택 가능한 호출 규약일 뿐이다. 공식 Python MCP 클라이언트로 직접 호출해도 되고, 순수 parser/provider를 얇은 CLI로 감싸도 된다. 후자가 현재 프로젝트의 의존성·장애 범위를 줄인다. 라이브 빌드/가격/계산을 원할 때만 별도 backend/로컬 companion을 추가한다.

다음 구현 후보는 **외부 원장과 공식 트리의 차이 보고서를 생성하는 독립 검수 스크립트**다. 우선 원장 쓰기 없이 후보 JSON만 만든다. 그다음 아이템 속성 조회를 확장한다. 이번 요청은 검증·분석까지이며 제품 코드·공개 데이터·배포는 변경하지 않았다.

근거: [도구 등록/실행](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/src/mcp_server.py), [버전 manifest](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/data/game/version.json), [패시브 resolver](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/src/parsers/passive_tree_resolver.py), [젬 검사 구현](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/src/optimizer/gem_synergy_calculator.py).
