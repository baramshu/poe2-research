# poe2-mcp 검토 · 2026-12-07 KST

아래는 최초 정적 검토 기록이다. 이후 LLM 없이 실제 서버·도구 호출을 검증했으며 결과와 도입 판단은 `MCP_INTEGRATION.md`에 기록했다. 실제 PoB 조작·게임 검증은 수행하지 않았다. 웹페이지와 게임 정보 원장에는 반영하지 않았다.

## 주 후보

저장소: https://github.com/HivemindOverlord/poe2-mcp

확인한 main HEAD: `6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9`(2026-10-25). 저장소 pushed_at은 11/23이지만 이를 main 코드 수정일로 쓰지 않는다.

- Python 3.9 이상. PoB 코드 입출력, poe.ninja 캐릭터/상위 빌드 조회, 패시브·젬·아이템 모드 검색/검사, 주문 DPS 계산을 제공하는 MCP 서버다.
- `src/mcp_server.py`의 `_register_tools()` 반환 목록에 `types.Tool` 선언 46개를 확인했다. `pob_status`, `pob_install_addon`, `pob_get_passive_tree`, `pob_get_build`, `pob_load_build`, `pob_get_calcs` 6개도 등록·dispatch에 포함된다. README의 ‘38개·PoB bridge 미등록’은 현재 소스와 다르다. 실행 시 목록 호출은 미검증이다.
- `src/pob/client.py`는 로컬 실행 중인 PoB와 TCP로 통신한다(49085, 검색 fallback 49086–49088). 실제 PoB 엔진 결과 조회와 서버의 자체 주문 계산기는 구분해야 한다.
- `calculate_character_dps`는 호출자가 집계한 증가/증폭·시전속도·적 저항 등의 입력을 별도 `spell_dps_calculator.py`에 전달한다. 이를 모든 공격·스냅샷·다중 적중·전투 조건의 실측 검증으로 취급하지 않는다.
- `data/game/version.json`은 patch 0.5, `data-v0.5.0-r12`를 명시한다. 스킬 데이터의 PoB 커밋·일부 재추출 날짜도 별도 기록돼 있다. 데이터 원본은 게임 추출 + 일부 PoB 보완이며 1.0 확정 근거로 전용할 수 없다.
- README의 자동 갱신 표현과 달리 `ensure_data_current()`는 기존 데이터 갱신에 consent/`POE2_MCP_AUTO_UPDATE=1`을 요구한다. 로컬 데이터가 전혀 없는 최초 bootstrap은 별도 동작이다. ‘자동으로 항상 최신’으로 요약하지 않는다.
- 프로젝트는 MIT로 안내하지만 LICENSE 제목에 Contribution Restrictions가 붙어 있다. 재사용한다면 파일 원문과 게임 자산 권리를 별도로 확인한다.

## 동명 후보

https://github.com/deepwa7er/poe2-mcp

Python 3.11+ / uv 기반. README상 PoB 코드 읽기, 노드 검색·최단 경로·점수 예산·클래스 영역 필터 및 제작 조언 등을 제공한다. 이번에는 README·메타데이터만 확인했으며 구현 정확성·데이터 출처·PoE1 혼입 여부는 미검수다. 주 후보와 같은 도구로 혼동하지 않는다.

## 이 프로젝트에 적용할 판단

패시브/모드 검색과 PoB 결과를 구조적으로 가져오는 보조 도구 후보로 적합하다. 공개 원장의 공식·PoE2DB 출처를 대체하지 않는다. 도입한다면 고정 커밋·데이터 버전을 기록하고 알려진 PoB2 빌드와 실제 도구 출력을 대조한 후 채택한다. 한국어 용어·0.5/1.0 분리·스냅샷/샷건·사냥/보스 문맥은 기존 검수 기준을 유지한다.

근거 파일: [도구 등록](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/src/mcp_server.py), [버전](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/data/game/version.json), [PoB client](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/src/pob/client.py), [갱신 정책](https://github.com/HivemindOverlord/poe2-mcp/blob/6987cbdbd78de6bfc322e8f9eb5d6a0875a9bde9/src/data/data_distributor.py).
