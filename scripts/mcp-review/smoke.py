import asyncio
import json
import os
import sys
from pathlib import Path
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

root = Path(sys.argv[1]).resolve()
script_dir = Path(__file__).parent.resolve()

async def main():
    env = {k: os.environ[k] for k in ('SYSTEMROOT', 'WINDIR', 'TEMP', 'TMP', 'PATH') if k in os.environ}
    env.update(ENABLE_AI_INSIGHTS='false', ENABLE_TRADE_INTEGRATION='false',
               POE2_MCP_NO_DATA_FETCH='1', POE2_MCP_NO_CODE_CHECK='1', PYTHONIOENCODING='utf-8')
    params = StdioServerParameters(command=sys.executable, args=[str(script_dir/'run_server.py'), str(root)], cwd=str(root/'vendor'), env=env)
    with (root/'server.log').open('w', encoding='utf-8') as errlog:
        async with stdio_client(params, errlog=errlog) as (r, w):
            async with ClientSession(r, w) as session:
                init = await session.initialize()
                tools = await session.list_tools()
                report = {'server': init.serverInfo.model_dump(), 'llm_enabled': False,
                          'external_network': 'blocked in child', 'tools': [t.model_dump() for t in tools.tools], 'calls': []}
                cases = [
                    ('health_check', {}),
                    ('get_available_mods', {'generation_type':'PREFIX','item_class':'Wand','limit':3}),
                    ('validate_support_combination', {'support_gems':['ReviewMissingSupport'],'spell_name':'Fireball'}),
                    ('import_pob', {'pob_xml': '<PathOfBuilding version="2"><Build level="90" className="Sorceress" ascendClassName="Stormweaver"/><Skills><SkillSet><Skill label="Main" enabled="true"><Gem nameSpec="Fireball" level="20" quality="0" enabled="true"/></Skill></SkillSet></Skills><Tree activeSpec="1"><Spec nodes="56349"/></Tree></PathOfBuilding>'}),
                    ('calculate_character_dps', {'spell_stats': {'name':'Review fixture','base_damage_min':100,'base_damage_max':100,'damage_effectiveness':1,'base_crit_chance':0,'base_cast_time':1,'damage_types':['fire']},'increased_spell_damage':100,'more_multipliers':[50],'increased_cast_speed':20}),
                    ('inspect_passive_node', {'node_name': 'Internal Layer'}),
                    ('validate_support_combination', {'support_gems':['Wildfire','Wildfire'],'spell_name':'Fireball'}),
                    ('list_all_keystones', {'limit': 3, 'format': 'json'}),
                    ('inspect_keystone', {'keystone_name': 'Chaos Inoculation'}),
                    ('list_all_base_items', {'filter_name': 'Sapphire', 'limit': 3}),
                    ('search_mods_by_stat', {'stat_keyword': 'additional_strength', 'limit': 3}),
                    ('inspect_support_gem', {'support_name': 'Wildfire'}),
                    ('inspect_spell_gem', {'gem_name': 'Fireball'}),
                    ('validate_build_constraints', {'character_data': {'fire_resistance': -24, 'cold_resistance': -38, 'lightning_resistance': 0, 'chaos_resistance': 19, 'life_plus_es': 1199, 'level': 59}}),
                ]
                for name, args in cases:
                    result = await session.call_tool(name, args)
                    texts = [c.text for c in result.content if hasattr(c, 'text')]
                    report['calls'].append({'name': name, 'args': args, 'isError': result.isError, 'text': '\n'.join(texts)})
                (root/'smoke-results.json').write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
                print(json.dumps({'tools': len(tools.tools), 'calls': [{'name': c['name'], 'isError': c['isError'], 'preview': c['text'][:170]} for c in report['calls']]}, ensure_ascii=False))

asyncio.run(main())
