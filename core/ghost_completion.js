/**
 * @license
 * Ghost Block Completion for Scratch Blocks (remixwarp fork)
 * 代码补全 —— 由「rw积木XML补全库」正式数学/算法类条目驱动。
 *
 * 预览：实心原积木 + 虚线补全积木，直接拼接在原积木链尾部（Blockly 原生连接，零偏移）。
 * 每条规则支持多个补全 XML（applyXmls），可左右切换；单条多补全在预览下方提供切换。
 * 图标线条风格，配色读编辑器主题 CSS 变量与 --ui-primary 主色。
 */
'use strict';

(function (Blockly) {
  if (!Blockly || Blockly.GhostCompletion) return;

  var GC = {};
  Blockly.GhostCompletion = GC;

var DEFAULT_RULES = [{"id":"lib3-m2-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">i</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-b","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib4-m2-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib4-m3-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib5-m2-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M2·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib5-m3-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M3·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib6-m2-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib6-m3-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib7-m2-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib7-m3-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib9-m2-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-b","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib10-m2-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">res</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-b","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib15-m2-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">tan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m2-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">cos</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-a","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案A（保留原参数）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-b","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案B（对齐模板）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true}];
  var RULES_KEY = 'rw:completion-rules';
  var DISABLED_KEY = 'rw:completion-rules-disabled';
  var SVGNS = 'http://www.w3.org/2000/svg';

  // ---------- 规则规范化 / 迁移 ----------
  function normalizeRule(r) {
    if (!r) return r;
    if (!Array.isArray(r.applyXmls) || !r.applyXmls.length) {
      r.applyXmls = r.applyXml ? [r.applyXml] : [];
    }
    if (!r.applyXml && r.applyXmls.length) r.applyXml = r.applyXmls[0];
    return r;
  }
  // 已废弃：花纹绘制循环（LIB-016）两条规则
  function isObsolete(r) {
    return !!r && (r.libid === 'LIB-016' || /花纹绘制循环/.test(r.title || ''));
  }
  function loadRules() {
    var rules = null;
    try {
      var raw = localStorage.getItem(RULES_KEY);
      if (raw) rules = JSON.parse(raw);
    } catch (e) {}
    if (!rules || !rules.length) {
      rules = JSON.parse(JSON.stringify(DEFAULT_RULES));
    }
    var cleaned = [], changed = false;
    for (var n = 0; n < rules.length; n++) {
      if (isObsolete(rules[n])) { changed = true; continue; }
      var before = Array.isArray(rules[n].applyXmls) ? rules[n].applyXmls.length : -1;
      normalizeRule(rules[n]);
      if (before !== rules[n].applyXmls.length) changed = true;
      cleaned.push(rules[n]);
    }
    rules = cleaned;
    if (changed) { try { localStorage.setItem(RULES_KEY, JSON.stringify(rules)); } catch (e) {} }
    var disabled = {};
    try { disabled = JSON.parse(localStorage.getItem(DISABLED_KEY) || '{}') || {}; } catch (e) {}
    for (var i = 0; i < rules.length; i++) rules[i].enabled = !disabled[rules[i].id];
    return rules;
  }
  function saveRules(rules) {
    try { localStorage.setItem(RULES_KEY, JSON.stringify(rules)); } catch (e) {}
  }

  // ---------- 状态 ----------
  var host = null;
  var groups = [];          // 同类型补全分组（libid+title），每组含 n 种补全方式
  var gi = 0;               // 当前组索引
  var vi = 0;               // 当前组内变体索引
  var candidates = [];      // 兼容：指向当前组的 variants
  var candIndex = 0;        // 兼容：指向 vi
  function currentCand () { return (groups[gi] && groups[gi].variants[vi]) || null; }
  var activeWorkspace = null;
  var enabled = true;
  var focusBlockId = null;
  var focusChain = null;
  var dismissedKey = '';
  var scanTimer = null;
  var previewWorkspace = null;
  var previewIds = [];
  var inPreviewOp = false;
  var accent = '#75c1c4';

  // ---------- 线条风格图标 ----------
  function lineIcon(d, vb) {
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 24 24') + '">' +
      '<path d="' + d + '" fill="none" stroke="#000" stroke-width="2.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>');
  }
  var ICONS = {
    prev:  lineIcon('M15 5 L8 12 L15 19'),
    next:  lineIcon('M9 5 L16 12 L9 19'),
    apply: lineIcon('M4.5 12.5 L10 18 L19.5 6.5'),
    close: lineIcon('M6 6 L18 18 M18 6 L6 18')
  };

  // ---------- 主题 ----------
  function themeVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      if (v) return v;
    } catch (e) {}
    return fallback;
  }
  function isDarkTheme() {
    var scheme = themeVar('--color-scheme', '');
    if (scheme === 'dark' || scheme === 'light') return scheme === 'dark';
    var name = '';
    try { name = document.documentElement.getAttribute('data-gui-theme') || ''; } catch (e) {}
    return /dark|midnight|night/i.test(name);
  }
  function getTheme () {
    var dark = isDarkTheme();
    accent = themeVar('--ui-primary', dark ? '#75c1c4' : '#4c97ff');
    return {
      dark: dark,
      panelBg: themeVar('--ui-modal-background', dark ? '#1e1e1e' : '#ffffff'),
      panelFg: themeVar('--ui-modal-foreground', dark ? '#eeeeee' : '#575e75'),
      headBg: themeVar('--ui-modal-header-background', dark ? '#2b2b2b' : '#f0f4ff'),
      headFg: themeVar('--ui-modal-header-foreground', dark ? '#ffffff' : '#2d4373'),
      btnBg: themeVar('--ui-secondary', dark ? '#2e2e2e' : '#eef4fc'),
      border: accent,
      subText: themeVar('--ui-tertiary', dark ? '#888888' : '#9aa7bd'),
      divider: themeVar('--ui-tertiary', dark ? '#454545' : '#dfe6f2'),
      previewBg: themeVar('--ui-tertiary', dark ? '#252526' : '#f7f9fc'),
      addStroke: accent
    };
  }

  // ---------- 工作区链工具 ----------
  function collectChains(ws) {
    var chains = [];
    var tops = ws.getTopBlocks ? ws.getTopBlocks(true) : [];
    for (var i = 0; i < tops.length; i++) {
      var b = tops[i], sig = [], blocks = [], guard = 0;
      while (b && guard++ < 300) {
        sig.push(b.type); blocks.push(b);
        var next = null; try { next = b.getNextBlock(); } catch (e) {}
        b = next;
      }
      if (sig.length) chains.push({sig: sig, blocks: blocks, firstBlock: blocks[0]});
    }
    return chains;
  }
  function findChainForBlock(ws, blockId) {
    if (!blockId) return null;
    var b = ws.getBlockById && ws.getBlockById(blockId);
    if (!b) return null;
    var guard = 0;
    while (b.getParent && b.getParent() && guard++ < 200) b = b.getParent();
    var chains = collectChains(ws);
    for (var i = 0; i < chains.length; i++) {
      if (chains[i].firstBlock && chains[i].firstBlock.id === b.id) return chains[i];
    }
    for (var j = 0; j < chains.length; j++) {
      for (var k = 0; k < chains[j].blocks.length; k++) {
        if (chains[j].blocks[k].id === blockId) return chains[j];
      }
    }
    return null;
  }

  // ---------- 检索：opcode -> 规则候选（多补全展开为多个候选） ----------
  function detectCandidates (ws, block) {
    if (!block) return [];
    var rules = loadRules();
    var opcode = block.type || '';
    var chain = findChainForBlock(ws, block.id);
    var chainFirst = chain && chain.firstBlock ? chain.firstBlock.type : '';
    var map = {}, groupsOut = [];
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.enabled === false) continue;
      if (!(r.opcode === opcode || (r.opcode === chainFirst && opcode !== chainFirst))) continue;
      var key = (r.libid || 'CUSTOM') + '|' + (r.title || r.id);
      var grp = map[key];
      if (!grp) {
        grp = { key: key, libid: r.libid || '', title: r.title || r.label || '',
                opcode: r.opcode, mode: r.mode, variants: [] };
        map[key] = grp; groupsOut.push(grp);
      }
      var variants = (r.applyXmls && r.applyXmls.length) ? r.applyXmls : [r.applyXml];
      for (var vi = 0; vi < variants.length; vi++) {
        if (!variants[vi]) continue;
        grp.variants.push({
          id: r.id + '#' + vi, ruleId: r.id, variantIndex: vi, variantCount: variants.length,
          libid: r.libid, title: r.title, label: r.label || ('方案 ' + (vi + 1)),
          opcode: r.opcode, mode: r.mode, applyXml: variants[vi], detectXml: r.detectXml || '',
          ops: r.ops || [], chain: chain
        });
      }
    }
    groupsOut.sort(function (a, b) {
      if (a.mode !== b.mode) return a.mode === 'replace' ? -1 : 1;
      return String(a.title).localeCompare(String(b.title));
    });
    return groupsOut;
  }

  // ---------- XML 工具 ----------
  function domToXmlText(xmlText) {
    return /^\s*<xml[\s>]/i.test(xmlText) ? xmlText :
      ('<xml xmlns="http://www.w3.org/1999/xhtml">' + xmlText + '</xml>');
  }
  function nodeName(n) { return (n.nodeName || '').replace(/^.*:/, ''); }
  // 取 applyXml 首块之后的「补全增量」(next 链)，用于实心原块 + 虚线补全拼接
  function deltaXmlOf(applyXml) {
    try {
      var doc = Blockly.Xml.textToDom(domToXmlText(applyXml));
      var first = null;
      for (var i = 0; i < doc.childNodes.length; i++) {
        if (doc.childNodes[i].nodeType === 1 && nodeName(doc.childNodes[i]) === 'block') {
          first = doc.childNodes[i]; break;
        }
      }
      if (!first) return '';
      var next = null;
      for (var j = 0; j < first.childNodes.length; j++) {
        if (first.childNodes[j].nodeType === 1 && nodeName(first.childNodes[j]) === 'next') {
          next = first.childNodes[j]; break;
        }
      }
      if (!next) return '';
      var wrap = '<xml xmlns="http://www.w3.org/1999/xhtml">';
      for (var k = 0; k < next.childNodes.length; k++) {
        if (next.childNodes[k].nodeType === 1) wrap += new XMLSerializer().serializeToString(next.childNodes[k]);
      }
      return wrap + '</xml>';
    } catch (e) { return ''; }
  }
  function firstOpcodeOf(xml) {
    var m = String(xml || '').match(/<block[^>]*\btype="([^"]+)"/);
    return m ? m[1] : '';
  }
  function detectModeSimple(detectXml, applyXml) {
    var a = firstOpcodeOf(detectXml), b = firstOpcodeOf(applyXml);
    return (a && b && a === b) ? 'replace' : 'insert';
  }

  // ---------- 只读预览 workspace ----------
  function ensurePreviewWorkspace() {
    if (previewWorkspace) return previewWorkspace;
    try {
      var box = document.createElement('div');
      box.style.cssText = 'position:absolute;left:-10000px;top:0;width:800px;height:600px;';
      box.setAttribute('aria-hidden', 'true');
      document.body.appendChild(box);
      previewWorkspace = Blockly.inject(box, {
        readOnly: true, trashcan: false, scrollbars: false, sounds: false,
        toolbox: '<xml></xml>'
      });
    } catch (e) { previewWorkspace = null; }
    return previewWorkspace;
  }
  function ghostifySvg(root, theme) {
    try {
      var paths = root.querySelectorAll ? root.querySelectorAll('path') : [];
      for (var i = 0; i < paths.length; i++) {
        var p = paths[i], fill = p.getAttribute('fill');
        if (fill && fill !== 'none') {
          p.setAttribute('fill-opacity', '0.28');
          p.setAttribute('stroke', theme.addStroke);
          p.setAttribute('stroke-width', '2');
          p.setAttribute('stroke-dasharray', '5 3');
        }
      }
    } catch (e) {}
    return root;
  }
  // 渲染：实心原积木 + 虚线补全积木，拼成一张 SVG
  function renderCompletionSvg (detectXml, applyXml, mode, ghost) {
    var pw = ensurePreviewWorkspace();
    if (!pw) return null;
    var theme = getTheme();
    try {
      pw.clear();
      var ghostIds = {};
      var renderedOk = false;
      if (mode === 'replace') {
        // 先尝试整链注入（实心首块 + 虚线补全）
        try { Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(domToXmlText(applyXml)), pw); } catch (e) {}
        var tops = pw.getTopBlocks ? pw.getTopBlocks(true) : [];
        var good = [];
        for (var t = 0; t < tops.length; t++) {
          var sr = tops[t].getSvgRoot && tops[t].getSvgRoot();
          if (sr && sr.parentNode && sr.getAttribute && sr.getAttribute('transform')) good.push(tops[t]);
        }
        if (good.length) {
          for (var g = 0; g < good.length; g++) {
            var cb = good[g], first = true, guard = 0;
            while (cb && guard++ < 200) {
              if (!first || good.length > 1) ghostIds[cb.id] = true;
              first = false;
              var nx = null; try { nx = cb.getNextBlock(); } catch (e) {}
              cb = nx;
            }
          }
          renderedOk = true;
        } else {
          // 降级：帽子块（procedures_definition / event_whenflagclicked 等）在独立
          // workspace 注入会抛 connection 异常。改为只渲染 next 补全增量链。
          pw.clear(); ghostIds = {};
          var delta = deltaXmlOf(applyXml);
          if (delta) {
            try { Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(delta), pw); } catch (e) {}
            var rb = pw.getAllBlocks ? pw.getAllBlocks(false) : [];
            for (var q = 0; q < rb.length; q++) ghostIds[rb[q].id] = true;
            renderedOk = rb.length > 0;
          }
        }
      } else {
        // insert：原积木实心单独一段，补全整链虚线，移到右侧避免重叠
        var solidBlocks = [];
        if (detectXml && detectXml.trim()) {
          try {
            var ins = Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(domToXmlText(detectXml)), pw);
            if (ins) solidBlocks = ins;
          } catch (e) {}
        }
        var solidRight = 0;
        for (var si = 0; si < solidBlocks.length; si++) {
          var sb = solidBlocks[si];
          try {
            var sh = sb.getHeightWidth ? sb.getHeightWidth() : {width: 40};
            solidRight = Math.max(solidRight, (sb.getRelativeToSurfaceXY ? sb.getRelativeToSurfaceXY().x : 0) + (sh.width || 40));
          } catch (e) {}
        }
        var insBlocks = [];
        if (applyXml && applyXml.trim()) {
          try { insBlocks = Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(domToXmlText(applyXml)), pw) || []; } catch (e) {}
        }
        for (var ii = 0; ii < insBlocks.length; ii++) {
          ghostIds[insBlocks[ii].id] = true;
          try {
            var ip = insBlocks[ii].getRelativeToSurfaceXY();
            insBlocks[ii].moveBy((solidRight + 40) - ip.x, 0 - ip.y);
          } catch (e) {}
        }
        renderedOk = true;
      }
      if (!renderedOk) return null;
      // 只 clone 顶层块：SVG root 已含完整 next/statement 子链（对齐 xml.html）
      var roots = [];
      var tops2 = pw.getTopBlocks ? pw.getTopBlocks(false) : [];
      for (var k = 0; k < tops2.length; k++) {
        var r2 = tops2[k].getSvgRoot && tops2[k].getSvgRoot();
        if (r2 && r2.parentNode && r2.getAttribute && r2.getAttribute('transform')) {
          roots.push({el: r2, id: tops2[k].id});
        }
      }
      if (!roots.length) {
        var canvas = pw.getCanvas && pw.getCanvas();
        if (canvas) Array.prototype.forEach.call(canvas.children, function (el) {
          if (el.tagName && el.tagName.toLowerCase() === 'g' && el.getAttribute('transform')) roots.push({el: el, id: ''});
        });
      }
      if (!roots.length) return null;
      var pad = 10, minGap = 12, cursorY = 0, totalW = 0;
      var g = document.createElementNS(SVGNS, 'g');
      for (var ri = 0; ri < roots.length; ri++) {
        if (ghost !== false && roots[ri].id && ghostIds[roots[ri].id]) ghostifySvg(roots[ri].el, theme);
        var clone = roots[ri].el.cloneNode(true);
        var bb; try { bb = roots[ri].el.getBBox(); } catch (e) { bb = {x: 0, y: 0, width: 40, height: 24}; }
        var w = Math.max(bb.width || 0, 40), h = Math.max(bb.height || 0, 24);
        clone.setAttribute('transform', 'translate(' + (pad - (bb.x || 0)) + ', ' + (cursorY + pad - (bb.y || 0)) + ')');
        g.appendChild(clone);
        cursorY += h + minGap;
        if (w > totalW) totalW = w;
      }
      var W = Math.max(Math.ceil(totalW) + pad * 2, 80);
      var H = Math.max(Math.ceil(cursorY) + pad, 50);
      var svg = document.createElementNS(SVGNS, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('width', W); svg.setAttribute('height', H);
      svg.setAttribute('style', 'display:block;max-width:100%;height:auto;');
      svg.appendChild(g);
      return svg;
    } catch (e) { return null; }
  }
  GC.previewDataUrl = function (detectXml, applyXml, ghost) {
    // 兼容旧签名 (xmlText, ghost)
    if (typeof applyXml === 'boolean') { ghost = applyXml; applyXml = detectXml; detectXml = ''; }
    var mode = detectModeSimple(detectXml, applyXml);
    var svg = renderCompletionSvg(detectXml || '', applyXml || '', mode, ghost !== false);
    if (!svg) return '';
    try {
      var s = new XMLSerializer().serializeToString(svg);
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    } catch (e) { return ''; }
  };

  // ---------- 真实积木预览：增量接到原链尾部（零偏移、可拖动） ----------
  function previewBlockIds() { return previewIds.slice(); }
  function clearPreview() {
    var wasInOp = inPreviewOp;
    inPreviewOp = true;
    if (activeWorkspace) {
      for (var i = 0; i < previewIds.length; i++) {
        var b = activeWorkspace.getBlockById && activeWorkspace.getBlockById(previewIds[i]);
        if (b) { try { b.dispose(false, false); } catch (e) {} }
      }
    }
    previewIds = [];
    inPreviewOp = wasInOp;
  }
  function markGhostBlock(block, theme) {
    try {
      var svg = block.getSvgRoot && block.getSvgRoot();
      if (!svg) return;
      svg.style.opacity = '0.55';
      var paths = svg.querySelectorAll('path');
      for (var i = 0; i < paths.length; i++) {
        var p = paths[i], fill = p.getAttribute('fill');
        if (fill && fill !== 'none') {
          if (!p.getAttribute('data-gc-fill')) p.setAttribute('data-gc-fill', fill);
          p.setAttribute('stroke', theme.addStroke);
          p.setAttribute('stroke-width', '2');
          p.setAttribute('stroke-dasharray', '5 3');
          p.setAttribute('fill-opacity', '0.6');
        }
      }
    } catch (e) {}
  }
  function unmarkBlock(block) {
    try {
      var svg = block.getSvgRoot && block.getSvgRoot();
      if (!svg) return;
      svg.style.opacity = '';
      var paths = svg.querySelectorAll('path[data-gc-fill]');
      for (var i = 0; i < paths.length; i++) {
        var p = paths[i];
        p.setAttribute('fill', p.getAttribute('data-gc-fill'));
        p.removeAttribute('data-gc-fill');
        p.removeAttribute('stroke-dasharray');
        p.removeAttribute('stroke-width');
        p.removeAttribute('fill-opacity');
        p.removeAttribute('stroke');
      }
    } catch (e) {}
  }
  function insertPreview(cand, theme) {
    clearPreview();
    if (!activeWorkspace) return;
    var ws = activeWorkspace;
    var delta = deltaXmlOf(cand.applyXml);
    if (!delta) return;
    var tail = null;
    if (focusChain && focusChain.blocks && focusChain.blocks.length) {
      tail = focusChain.blocks[focusChain.blocks.length - 1];
    }
    var before = {};
    (ws.getAllBlocks ? ws.getAllBlocks(false) : []).forEach(function (b) { before[b.id] = true; });
    inPreviewOp = true;
    try {
      Blockly.Events.setGroup(true);
      Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(delta), ws);
      Blockly.Events.setGroup(false);
    } catch (e) { try { Blockly.Events.setGroup(false); } catch (e2) {} }
    var fresh = [];
    (ws.getAllBlocks ? ws.getAllBlocks(false) : []).forEach(function (b) {
      if (!before[b.id]) fresh.push(b);
    });
    if (!fresh.length) { setTimeout(function () { inPreviewOp = false; }, 60); return; }
    // 原生连接：完美贴合原链尾部，零偏移
    if (tail) {
      try {
        var nc = tail.nextConnection, pc = null;
        for (var q = 0; q < fresh.length; q++) {
          if (fresh[q].previousConnection) { pc = fresh[q].previousConnection; break; }
        }
        if (nc && pc && !nc.isConnected()) nc.connect(pc);
        else if (fresh.length) {
          // 兜底：用原生工作区坐标紧贴原链尾部，不用 getBoundingClientRect 猜测（避免向下偏移）
          var tp = tail.getRelativeToSurfaceXY();
          var th = tail.getHeightWidth ? tail.getHeightWidth().height : 40;
          var fp = fresh[0].getRelativeToSurfaceXY();
          fresh[0].moveBy(tp.x - fp.x, (tp.y + th) - fp.y);
        }
      } catch (e) {}
    }
    for (var i = 0; i < fresh.length; i++) {
      fresh[i].__gcPreview = true;
      markGhostBlock(fresh[i], theme);
      previewIds.push(fresh[i].id);
    }
    setTimeout(function () { inPreviewOp = false; }, 60);
  }

  // ---------- 小框 / 大框 ----------
  function ensureHost() {
    if (host && host.parentNode) return host;
    host = document.createElement('div');
    host.className = 'blocklyGhostHost';
    document.body.appendChild(host);
    return host;
  }
  function makeIconButton(iconKey, title, onClick, theme, opts) {
    opts = opts || {};
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'blocklyGhostIconBtn';
    btn.title = title;
    var size = opts.primary ? 28 : 26;
    btn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;' +
      'width:' + size + 'px;height:' + size + 'px;padding:0;margin:0;' +
      'border:1px solid ' + (opts.primary ? theme.border : 'transparent') + ';' +
      'border-radius:6px;background:' + (opts.primary ? theme.border : 'transparent') + ';' +
      'color:' + (opts.primary ? theme.headFg : theme.panelFg) + ';cursor:' + (opts.disabled ? 'default' : 'pointer') + ';' +
      (opts.disabled ? 'opacity:.3;' : '');
    var span = document.createElement('span');
    var url = ICONS[iconKey];
    span.style.cssText = 'display:block;width:16px;height:16px;background-color:currentColor;' +
      '-webkit-mask-image:url("' + url + '");mask-image:url("' + url + '");' +
      '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;' +
      '-webkit-mask-position:center;mask-position:center;' +
      '-webkit-mask-size:contain;mask-size:contain;';
    btn.appendChild(span);
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
    if (!opts.disabled) {
      btn.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        try { onClick(); } catch (err) {}
      });
    }
    return btn;
  }
  function buildBar(theme, cand, big) {
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:4px;' +
      (big ? 'padding:8px 10px;border-top:1px solid ' + theme.subText + ';' : 'padding:3px 4px;');
    var single = candidates.length < 2;
    bar.appendChild(makeIconButton('prev', '上一个版本（← / A）', function () { cycle(-1); }, theme, {disabled: single}));
    var cnt = document.createElement('span');
    cnt.style.cssText = 'min-width:30px;text-align:center;opacity:.8;font-size:11px;font-variant-numeric:tabular-nums;';
    cnt.textContent = (candIndex + 1) + '/' + candidates.length;
    bar.appendChild(cnt);
    bar.appendChild(makeIconButton('apply', '套用（Tab / Enter）', function () { accept(); }, theme, {primary: true}));
    bar.appendChild(makeIconButton('next', '下一个版本（→ / D）', function () { cycle(1); }, theme, {disabled: single}));
    if (big) bar.appendChild(makeIconButton('close', '关闭（Esc）', close, theme, {}));
    return bar;
  }
  function placeHost(h, big) {
    var vw = window.innerWidth || document.documentElement.clientWidth || 1200;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var box = h.getBoundingClientRect ? h.getBoundingClientRect() : {width: 130, height: 40};
    var w = box.width || 130, bh = box.height || 40;
    var x, y;
    if (big) {
      x = (vw - w) / 2; y = Math.max(60, (vh - bh) / 2 - 80);
    } else {
      var last = null;
      if (previewIds.length && activeWorkspace && activeWorkspace.getBlockById) {
        last = activeWorkspace.getBlockById(previewIds[previewIds.length - 1]);
      }
      var rect = null;
      try { if (last && last.getSvgRoot) rect = last.getSvgRoot().getBoundingClientRect(); } catch (e) {}
      if (rect && (rect.width || rect.height)) { x = rect.right + 8; y = rect.top - 4; }
      else if (focusChain && focusChain.firstBlock) {
        try {
          var r = focusChain.firstBlock.getSvgRoot().getBoundingClientRect();
          x = r.right + 8; y = r.top;
        } catch (e) { x = 120; y = 120; }
      } else { x = 120; y = 120; }
    }
    if (x + w > vw - 8) x = Math.max(8, x - w - (big ? 0 : 16));
    if (y + bh > vh - 8) y = Math.max(8, vh - bh - 8);
    h.style.left = Math.max(8, x) + 'px';
    h.style.top = Math.max(8, y) + 'px';
  }

  function renderGhost () {
    var group = groups[gi], cand = currentCand();
    if (!group || !cand) { clearGhost(); return; }
    var theme = getTheme();
    var h = ensureHost();
    h.innerHTML = '';
    h.style.cssText = 'position:fixed;z-index:10002;display:block;box-sizing:border-box;' +
      'width:360px;max-width:calc(100vw - 24px);background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
      'border:1px solid ' + theme.border + ';border-radius:10px;' +
      'box-shadow:0 8px 24px rgba(0,0,0,' + (theme.dark ? '.45' : '.18') + ');' +
      'font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;overflow:hidden;';
    // 卡片头：标题 + libid·当前方案 + 组指示 + 关闭
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;' +
      'padding:8px 10px;background:' + theme.headBg + ';color:' + theme.headFg + ';';
    var ht = document.createElement('div');
    ht.style.cssText = 'min-width:0;overflow:hidden;';
    var t1 = document.createElement('div');
    t1.style.cssText = 'font-weight:600;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    t1.textContent = group.title || cand.label || '补全';
    var t2 = document.createElement('div');
    t2.style.cssText = 'font-size:11px;opacity:.85;';
    t2.textContent = (group.libid || '') + ' · ' + (cand.label || '');
    ht.appendChild(t1); ht.appendChild(t2);
    head.appendChild(ht);
    if (groups.length > 1) {
      var gt = document.createElement('span');
      gt.style.cssText = 'font-size:11px;padding:1px 6px;border-radius:10px;background:' + theme.border +
        ';color:' + theme.headFg + ';white-space:nowrap;';
      gt.textContent = (gi + 1) + '/' + groups.length + ' 组';
      head.appendChild(gt);
    }
    head.appendChild(makeIconButton('close', '关闭 (Esc)', close, theme, {}));
    h.appendChild(head);
    // 预览区：实心原积木 + 虚线补全积木（xml.html 式渲染）
    var pv = document.createElement('div');
    pv.style.cssText = 'padding:10px;max-height:260px;overflow:auto;background:' + theme.previewBg +
      ';display:flex;align-items:center;justify-content:center;min-height:64px;';
    var svg = renderCompletionSvg(cand.detectXml || '', cand.applyXml, cand.mode, true);
    if (svg) pv.appendChild(svg);
    else {
      var nf = document.createElement('span');
      nf.style.cssText = 'opacity:.6;font-size:12px;';
      nf.textContent = '该补全暂无可视预览';
      pv.appendChild(nf);
    }
    h.appendChild(pv);
    // 变体切换条：同类型的 n 种补全方式
    if (group.variants.length > 1) {
      var sw = document.createElement('div');
      sw.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:6px;padding:6px 10px;' +
        'border-top:1px solid ' + theme.divider + ';';
      sw.appendChild(makeIconButton('prev', '上一种补全（← / A）', function () { cycle(-1); }, theme, {}));
      var cnt = document.createElement('span');
      cnt.style.cssText = 'min-width:64px;text-align:center;font-size:12px;font-variant-numeric:tabular-nums;';
      cnt.textContent = (vi + 1) + ' / ' + group.variants.length + ' 种';
      sw.appendChild(cnt);
      sw.appendChild(makeIconButton('next', '下一种补全（→ / D）', function () { cycle(1); }, theme, {}));
      h.appendChild(sw);
    }
    // 操作条
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:6px;padding:7px 10px;border-top:1px solid ' + theme.divider + ';';
    var hint = document.createElement('span');
    hint.style.cssText = 'flex:1;font-size:11px;opacity:.7;';
    hint.textContent = 'Tab/Enter 套用 · ←→ 切换 · Esc 关闭';
    bar.appendChild(hint);
    bar.appendChild(makeIconButton('apply', '套用（Tab / Enter）', function () { accept(); }, theme, {primary: true}));
    h.appendChild(bar);
    // 组切换（多个同 opcode 的不同类型补全）
    if (groups.length > 1) {
      var gb = document.createElement('div');
      gb.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:6px;padding:5px 10px;' +
        'border-top:1px solid ' + theme.divider + ';background:' + theme.headBg + ';';
      gb.appendChild(makeIconButton('prev', '上一组（↑ / W）', function () { cycleGroup(-1); }, theme, {}));
      var gcnt = document.createElement('span');
      gcnt.style.cssText = 'font-size:11px;opacity:.9;color:' + theme.headFg + ';';
      gcnt.textContent = '补全组 ' + (gi + 1) + ' / ' + groups.length + '（↑↓ 切换）';
      gb.appendChild(gcnt);
      gb.appendChild(makeIconButton('next', '下一组（↓ / S）', function () { cycleGroup(1); }, theme, {}));
      h.appendChild(gb);
    }
    // replace 模式：真实工作区即时虚线预览；insert：清掉
    if (cand.mode === 'replace') insertPreview(cand, theme); else clearPreview();
    placeHost(h, true);
    h.style.display = 'block';
  }
  function clearGhost() {
    clearPreview();
    if (host) { host.style.display = 'none'; host.innerHTML = ''; }
  }

  // ---------- 应用 ----------
  function accept() {
    if (!candidates.length || !activeWorkspace) return;
    var cand = currentCand();
    if (!cand) return;
    var ws = activeWorkspace;
    inPreviewOp = true;
    try {
      Blockly.Events.setGroup(true);
      var freshBlocks = [];
      for (var i = 0; i < previewIds.length; i++) {
        var b = ws.getBlockById && ws.getBlockById(previewIds[i]);
        if (b) freshBlocks.push(b);
      }
      for (var j = 0; j < freshBlocks.length; j++) {
        freshBlocks[j].__gcPreview = false;
        unmarkBlock(freshBlocks[j]);
      }
      // insert 模式：预览为空，直接注入并放到原链下方
      if (cand.mode === 'insert' && !freshBlocks.length) {
        try {
          var inserted = Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(domToXmlText(cand.applyXml)), ws);
          if (inserted && inserted.length && focusChain && focusChain.blocks && focusChain.blocks.length) {
            var tailB = focusChain.blocks[focusChain.blocks.length - 1];
            var tp = tailB.getRelativeToSurfaceXY();
            var th = tailB.getHeightWidth ? tailB.getHeightWidth().height : 40;
            var fp = inserted[0].getRelativeToSurfaceXY();
            inserted[0].moveBy(tp.x - fp.x, (tp.y + th) - fp.y);
          }
        } catch (e) {}
      }
      Blockly.Events.setGroup(false);
    } catch (e) { try { Blockly.Events.setGroup(false); } catch (e2) {} }
    previewIds = [];
    setTimeout(function () { inPreviewOp = false; }, 60);
    clearGhost();
    focusBlockId = null; focusChain = null; dismissedKey = '';
  }
  function close() {
    dismissedKey = focusBlockId || '';
    clearGhost();
    focusBlockId = null; focusChain = null;
  }
  function cycle (dir) {
    var g = groups[gi];
    if (!g || g.variants.length < 2) return;
    vi = (vi + dir + g.variants.length) % g.variants.length;
    candidates = g.variants; candIndex = vi;
    renderGhost();
  }
  function cycleGroup (dir) {
    if (groups.length < 2) return;
    gi = (gi + dir + groups.length) % groups.length;
    vi = 0; candidates = groups[gi].variants; candIndex = 0;
    renderGhost();
  }

  // ---------- 扫描触发 ----------
  function scan(opts) {
    opts = opts || {};
    if (!enabled || inPreviewOp) { if (!enabled) clearGhost(); return; }
    var ws = activeWorkspace || (Blockly.getMainWorkspace && Blockly.getMainWorkspace());
    if (!ws || (ws.options && ws.options.readOnly)) { clearGhost(); return; }
    activeWorkspace = ws;
    var block = null;
    if (focusBlockId) block = ws.getBlockById && ws.getBlockById(focusBlockId);
    if (!block && ws.getSelected && ws.getSelected()) block = ws.getSelected();
    if (!block) { clearGhost(); return; }
    if (block.__gcPreview) return;
    var key = block.id + '|' + block.type;
    if (key === dismissedKey && !opts.force) { clearGhost(); return; }
    var gs = detectCandidates(ws, block);
    if (!gs.length) { clearGhost(); return; }
    focusChain = findChainForBlock(ws, block.id);
    groups = gs; gi = 0; vi = 0;
    candidates = groups[0].variants; candIndex = 0;
    dismissedKey = '';
    renderGhost();
  }
  function scheduleScan(delay) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(function () { scan(); }, delay || 240);
  }
  function onBlockEvent(ev) {
    if (!enabled || inPreviewOp || !ev) return;
    var id = ev.blockId || (ev.block && ev.block.id);
    if (!id) return;
    var b = activeWorkspace && activeWorkspace.getBlockById && activeWorkspace.getBlockById(id);
    if (b && b.__gcPreview) return;
    focusBlockId = id;
    dismissedKey = '';
    clearGhost();
    scheduleScan(260);
  }

  // ---------- 安装 ----------
  function install() {
    if (GC.installed) return;
    GC.installed = true;
    var ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
    if (ws && ws.options && ws.options.ghostCompletion &&
        typeof ws.options.ghostCompletion.enabled === 'boolean') {
      enabled = ws.options.ghostCompletion.enabled;
    }
    if (ws && ws.addChangeListener) {
      ws.addChangeListener(function (ev) {
        if (!enabled || inPreviewOp || !ev) return;
        var t = ev.type;
        if (t === 'endDrag' || t === 'blockDrag' || t === 'create' ||
            (t === 'drag' && !ev.isStart) || t === 'selected') {
          onBlockEvent(ev); return;
        }
        if (focusBlockId && !ev.isUiEvent) scheduleScan(340);
      });
    }
    GC.scan = function () { scan({force: true}); };
    GC.getRules = function () { return loadRules(); };
    GC.setRules = function (rules) {
      saveRules(rules);
      try { localStorage.removeItem(DISABLED_KEY); } catch (e) {}
      clearGhost();
    };
    GC.setEnabled = function (v) { enabled = !!v; if (!enabled) clearGhost(); else scheduleScan(200); };
    GC.isEnabled = function () { return enabled; };
    GC.reset = function () { focusBlockId = null; focusChain = null; dismissedKey = ''; groups = []; gi = 0; vi = 0; clearGhost(); };
    try {
      window.addEventListener('rw:completion-rules-changed', function () { clearGhost(); });
    } catch (e) {}
    setTimeout(function () {
      try {
        var w = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
        if (w && w.getSelected && w.getSelected()) onBlockEvent({blockId: w.getSelected().id});
      } catch (e) {}
    }, 1000);
  }

  // ---------- 键盘 ----------
  var origKeyDown = Blockly.onKeyDown_;
  Blockly.onKeyDown_ = function (e) {
    if (enabled && currentCand()) {
      var code = e.keyCode;
      if (code === 37 || code === 65) { e.preventDefault(); cycle(-1); return; }   // ← / A 同类型上一种
      if (code === 39 || code === 68) { e.preventDefault(); cycle(1); return; }    // → / D 同类型下一种
      if (code === 38 || code === 87) { e.preventDefault(); cycleGroup(-1); return; } // ↑ / W 上一组
      if (code === 40 || code === 83) { e.preventDefault(); cycleGroup(1); return; }  // ↓ / S 下一组
      if (code === 9 || code === 13) { e.preventDefault(); accept(); return; }
      if (code === 27) { e.preventDefault(); close(); return; }
    }
    if (origKeyDown) return origKeyDown.apply(this, arguments);
  };

  GC.install = install;
  setTimeout(function () { try { install(); } catch (e) {} }, 0);

})(Blockly);
