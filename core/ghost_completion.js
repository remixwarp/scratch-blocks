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

var DEFAULT_RULES = [{"id":"lib3-m2-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">i</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-b","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib4-m2-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib4-m3-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib5-m2-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M2·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib5-m3-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M3·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib6-m2-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib6-m3-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib7-m2-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib7-m3-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib9-m2-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-b","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib10-m2-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">res</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-b","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib11-m2-a","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M2·方案A（保留原参数）","opcode":"event_whenflagclicked","mode":"replace","ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>","builtin":true},{"id":"lib11-m3-a","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M3·方案A（保留原参数）","opcode":"event_whenflagclicked","mode":"replace","ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib15-m2-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">tan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m2-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">cos</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-a","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案A（保留原参数）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-b","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案B（对齐模板）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true}];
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
  var candidates = [];
  var candIndex = 0;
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
  function getTheme() {
    var dark = isDarkTheme();
    accent = themeVar('--ui-primary', '#75c1c4');
    return {
      dark: dark,
      panelBg: themeVar('--ui-modal-background', dark ? '#1e1e1e' : '#ffffff'),
      panelFg: themeVar('--ui-modal-foreground', dark ? '#eeeeee' : '#575e75'),
      headBg: themeVar('--ui-modal-header-background', dark ? '#333333' : '#4c97ff'),
      headFg: themeVar('--ui-modal-header-foreground', '#ffffff'),
      btnBg: themeVar('--ui-secondary', dark ? '#2e2e2e' : '#eef4fc'),
      border: accent,
      subText: themeVar('--ui-tertiary', dark ? '#888888' : '#9aa7bd'),
      previewBg: dark ? '#252526' : '#f7f8fa',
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
  function detectCandidates(ws, block) {
    if (!block) return [];
    var rules = loadRules();
    var opcode = block.type || '';
    var chain = findChainForBlock(ws, block.id);
    var chainFirst = chain && chain.firstBlock ? chain.firstBlock.type : '';
    var matched = [];
    for (var i = 0; i < rules.length; i++) {
      var r = rules[i];
      if (r.enabled === false) continue;
      if (r.opcode === opcode || (r.opcode === chainFirst && opcode !== chainFirst)) {
        var variants = (r.applyXmls && r.applyXmls.length) ? r.applyXmls : [r.applyXml];
        for (var vi = 0; vi < variants.length; vi++) {
          if (!variants[vi]) continue;
          matched.push({
            id: r.id + '#' + vi, ruleId: r.id, variantIndex: vi, variantCount: variants.length,
            libid: r.libid, title: r.title, label: r.label, opcode: r.opcode,
            mode: r.mode, applyXml: variants[vi], detectXml: r.detectXml || '',
            ops: r.ops || [], chain: chain
          });
        }
      }
    }
    matched.sort(function (a, b) {
      if (a.ruleId === b.ruleId) return a.variantIndex - b.variantIndex;
      if (a.mode === b.mode) return 0;
      return a.mode === 'replace' ? -1 : 1;
    });
    return matched;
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
  function renderCompletionSvg(detectXml, applyXml, mode, ghost) {
    var pw = ensurePreviewWorkspace();
    if (!pw) return null;
    var theme = getTheme();
    try {
      pw.clear();
      var ghostIds = {};
      if (mode === 'replace') {
        // 整链注入（Blockly 自动布局），首块实心，其后所有块虚线
        try { Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(domToXmlText(applyXml)), pw); } catch (e) {}
        var tops = pw.getTopBlocks ? pw.getTopBlocks(true) : [];
        for (var t = 0; t < tops.length; t++) {
          var chainB = tops[t], guard = 0, first = true;
          while (chainB && guard++ < 200) {
            if (!first || tops.length > 1) ghostIds[chainB.id] = true;
            first = false;
            var nx = null; try { nx = chainB.getNextBlock(); } catch (e) {}
            chainB = nx;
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
          try {
            insBlocks = Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(domToXmlText(applyXml)), pw) || [];
          } catch (e) {}
        }
        for (var ii = 0; ii < insBlocks.length; ii++) {
          ghostIds[insBlocks[ii].id] = true;
          try {
            var ip = insBlocks[ii].getRelativeToSurfaceXY();
            insBlocks[ii].moveBy((solidRight + 40) - ip.x, 0 - ip.y);
          } catch (e) {}
        }
      }
      var blocks = pw.getAllBlocks ? pw.getAllBlocks(false) : [];
      var g = document.createElementNS(SVGNS, 'g');
      var count = 0;
      var minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
      for (var bi = 0; bi < blocks.length; bi++) {
        var b = blocks[bi];
        var r = b.getSvgRoot && b.getSvgRoot();
        if (!r || !r.parentNode) continue;
        var pos = b.getRelativeToSurfaceXY ? b.getRelativeToSurfaceXY() : {x: 0, y: 0};
        var hw = b.getHeightWidth ? b.getHeightWidth() : {width: 40, height: 24};
        var w = Math.max(hw.width || 40, 40), h = Math.max(hw.height || 24, 24);
        minX = Math.min(minX, pos.x); minY = Math.min(minY, pos.y);
        maxX = Math.max(maxX, pos.x + w); maxY = Math.max(maxY, pos.y + h);
        if (ghostIds[b.id] && ghost !== false) ghostifySvg(r, theme);
        g.appendChild(r.cloneNode(true));
        count++;
      }
      if (!count) return null;
      var pad = 8;
      var W = Math.max(Math.ceil(maxX - minX) + pad * 2, 60);
      var H = Math.max(Math.ceil(maxY - minY) + pad * 2, 30);
      var svg = document.createElementNS(SVGNS, 'svg');
      svg.setAttribute('viewBox', (minX - pad) + ' ' + (minY - pad) + ' ' + W + ' ' + H);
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

  function renderGhost() {
    if (!candidates.length) { clearGhost(); return; }
    var theme = getTheme();
    var cand = candidates[candIndex];
    var isInsert = cand.mode === 'insert';
    var h = ensureHost();
    h.innerHTML = '';
    if (isInsert) {
      clearPreview();
      h.style.cssText = 'position:fixed;z-index:10001;display:block;box-sizing:border-box;' +
        'width:340px;max-height:460px;overflow:hidden;background:' + theme.panelBg + ';' +
        'color:' + theme.panelFg + ';border:1px solid ' + theme.border + ';border-radius:10px;' +
        'box-shadow:0 8px 24px rgba(0,0,0,.28);font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
      var pv = document.createElement('div');
      pv.style.cssText = 'padding:10px;max-height:360px;overflow:auto;background:' + theme.previewBg + ';';
      var svg = renderCompletionSvg(cand.detectXml || '', cand.applyXml, 'insert', true);
      if (svg) pv.appendChild(svg);
      h.appendChild(pv);
      h.appendChild(buildBar(theme, cand, true));
      placeHost(h, true);
    } else {
      insertPreview(cand, theme);
      h.style.cssText = 'position:fixed;z-index:10002;display:block;' +
        'background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
        'border:1px solid ' + theme.border + ';border-radius:9px;' +
        'box-shadow:0 4px 14px rgba(0,0,0,.26);padding:2px 3px;' +
        'font:13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
      h.appendChild(buildBar(theme, cand, false));
      var xbtn = makeIconButton('close', '关闭 (Esc)', close, theme, {});
      xbtn.style.cssText = 'position:absolute;top:-9px;right:-9px;width:18px;height:18px;' +
        'border-radius:50%;background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
        'border:1px solid ' + theme.border + ';cursor:pointer;display:flex;align-items:center;justify-content:center;';
      xbtn.firstChild.style.cssText = 'display:block;width:10px;height:10px;background-color:currentColor;' +
        '-webkit-mask-image:url("' + ICONS.close + '");mask-image:url("' + ICONS.close + '");' +
        '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;' +
        '-webkit-mask-size:contain;mask-size:contain;';
      h.appendChild(xbtn);
      placeHost(h, false);
    }
    h.style.display = 'block';
  }
  function clearGhost() {
    clearPreview();
    if (host) { host.style.display = 'none'; host.innerHTML = ''; }
  }

  // ---------- 应用 ----------
  function accept() {
    if (!candidates.length || !activeWorkspace) return;
    var cand = candidates[candIndex];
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
  function cycle(dir) {
    if (candidates.length < 2) return;
    candIndex = (candIndex + dir + candidates.length) % candidates.length;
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
    var cands = detectCandidates(ws, block);
    if (!cands.length) { clearGhost(); return; }
    focusChain = findChainForBlock(ws, block.id);
    candidates = cands;
    candIndex = 0;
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
    GC.reset = function () { focusBlockId = null; focusChain = null; dismissedKey = ''; clearGhost(); };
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
    if (enabled && candidates.length) {
      var code = e.keyCode;
      if (code === 37 || code === 65) { e.preventDefault(); cycle(-1); return; }
      if (code === 39 || code === 68) { e.preventDefault(); cycle(1); return; }
      if (code === 9 || code === 13) { e.preventDefault(); accept(); return; }
      if (code === 27) { e.preventDefault(); close(); return; }
    }
    if (origKeyDown) return origKeyDown.apply(this, arguments);
  };

  GC.install = install;
  setTimeout(function () { try { install(); } catch (e) {} }, 0);

})(Blockly);
