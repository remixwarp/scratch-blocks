/**
 * @license
 * Ghost Block Completion for Scratch Blocks (remixwarp fork)
 * 代码补全 / 从别人的代码直接套过来 —— 由「rw积木XML补全库」正式条目驱动。
 *
 * 关键实现：预览阶段直接在主工作区插入「真实积木」，尺寸/坐标/拖动 100% 原生正确，
 * 不再用浮层 SVG 覆盖画布（那会导致糊成一团、拖不动、尺寸错位、旧块残留）。
 * replace 类：在原积木位置把原链替换为半透明候选链（紧凑条 < ✓ > + x）；
 * insert 类：不便在原积木上进行时引大框显示积木预览。
 * 图标线条风格，配色读编辑器主题 CSS 变量与 --ui-primary 主色。
 */
'use strict';

(function (Blockly) {
  if (!Blockly || Blockly.GhostCompletion) return;

  var GC = {};
  Blockly.GhostCompletion = GC;

var DEFAULT_RULES = [{"id":"lib3-m2-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">i</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-b","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib4-m2-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib4-m3-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib5-m2-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M2·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib5-m3-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M3·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib6-m2-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib6-m3-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib7-m2-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib7-m3-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib9-m2-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-b","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib10-m2-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">res</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-b","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib11-m2-a","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M2·方案A（保留原参数）","opcode":"event_whenflagclicked","mode":"replace","ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>","builtin":true},{"id":"lib11-m3-a","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M3·方案A（保留原参数）","opcode":"event_whenflagclicked","mode":"replace","ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib15-m2-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">tan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m2-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">cos</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-a","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案A（保留原参数）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-b","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案B（对齐模板）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true}];  // ---------- 规则持久化（与高级设置「代码补全」页共享） ----------
  var RULES_KEY = 'rw:completion-rules';
  var DISABLED_KEY = 'rw:completion-rules-disabled';

  function loadRules() {
    var rules = null;
    try {
      var raw = localStorage.getItem(RULES_KEY);
      if (raw) rules = JSON.parse(raw);
    } catch (e) {}
    if (!rules || !rules.length) {
      rules = JSON.parse(JSON.stringify(DEFAULT_RULES));
      try { localStorage.setItem(RULES_KEY, JSON.stringify(rules)); } catch (e) {}
    }
    var disabled = {};
    try { disabled = JSON.parse(localStorage.getItem(DISABLED_KEY) || '{}') || {}; } catch (e) {}
    for (var i = 0; i < rules.length; i++) rules[i].enabled = !disabled[rules[i].id];
    return rules;
  }
  function saveRules(rules) {
    try { localStorage.setItem(RULES_KEY, JSON.stringify(rules)); } catch (e) {}
  }

  // ---------- 状态 ----------
  var host = null;            // 紧凑条 / 大框容器
  var candidates = [];
  var candIndex = 0;
  var activeWorkspace = null;
  var enabled = true;
  var focusBlockId = null;
  var focusChain = null;      // 触发时记录的原链（原积木始终不动，直到应用）
  var dismissedKey = '';
  var scanTimer = null;
  var previewWorkspace = null;
  var svgCache = {};
  var previewIds = [];        // 当前临时预览积木的 id（真实积木）
  var inPreviewOp = false;    // 抑制预览插入/删除引发的重复扫描
  var accent = '#75c1c4';

  // ---------- 线条风格图标（stroke 随 currentColor） ----------
  function lineIcon(d, vb) {
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 24 24') + '">' +
      '<path d="' + d + '" fill="none" stroke="#000" stroke-width="2.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>');
  }
  var ICONS = {
    prev:  lineIcon('M15 5 L8 12 L15 19'),      // 小于号 <
    next:  lineIcon('M9 5 L16 12 L9 19'),       // 大于号 >
    apply: lineIcon('M4.5 12.5 L10 18 L19.5 6.5'), // 对号 ✓
    close: lineIcon('M6 6 L18 18 M18 6 L6 18')  // 叉 x
  };

  // ---------- 主题（读编辑器 CSS 变量 + --ui-primary 主色） ----------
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
  function getAccentColor() { return themeVar('--ui-primary', '#75c1c4'); }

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
    // 兜底：任意包含该块的链
    for (var j = 0; j < chains.length; j++) {
      for (var k = 0; k < chains[j].blocks.length; k++) {
        if (chains[j].blocks[k].id === blockId) return chains[j];
      }
    }
    return null;
  }

  // ---------- 检索：opcode -> 规则候选 ----------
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
      if (r.opcode === opcode || (r.opcode === chainFirst && opcode !== chainFirst)) matched.push(r);
    }
    var seen = {}, out = [];
    for (var k = 0; k < matched.length; k++) {
      if (seen[matched[k].id]) continue;
      seen[matched[k].id] = true;
      out.push({
        id: matched[k].id, libid: matched[k].libid, title: matched[k].title,
        label: matched[k].label, opcode: matched[k].opcode, mode: matched[k].mode,
        applyXml: matched[k].applyXml, ops: matched[k].ops || [], chain: chain
      });
    }
    out.sort(function (a, b) {
      if (a.mode === b.mode) return 0;
      return a.mode === 'replace' ? -1 : 1;
    });
    return out;
  }

  // ---------- 独立只读 workspace：给「代码补全」页生成预览 dataURL ----------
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
  function renderPreviewSvg(xmlText, ghost) {
    var pw = ensurePreviewWorkspace();
    if (!pw) return null;
    try {
      pw.clear();
      var xml = /^\s*<xml[\s>]/i.test(xmlText) ? xmlText :
        ('<xml xmlns="http://www.w3.org/1999/xhtml">' + xmlText + '</xml>');
      var dom = Blockly.Xml.textToDom(xml);
      Blockly.Xml.domToWorkspace(dom, pw);
      var roots = [];
      (pw.getTopBlocks ? pw.getTopBlocks(false) : []).forEach(function (b) {
        var r = b.getSvgRoot && b.getSvgRoot();
        if (r && r.parentNode && r.getAttribute && r.getAttribute('transform')) roots.push(r);
      });
      if (!roots.length) return null;
      var pad = 8, gap = 8, y = 0, maxW = 0;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      roots.forEach(function (r) {
        var c = r.cloneNode(true), bb;
        try { bb = r.getBBox(); } catch (e) { bb = {x:0,y:0,width:0,height:0}; }
        var w = Math.max(bb.width || 0, 40), h = Math.max(bb.height || 0, 24);
        c.setAttribute('transform', 'translate(' + (pad - (bb.x||0)) + ',' + (y + pad - (bb.y||0)) + ')');
        g.appendChild(c);
        y += h + gap; if (w > maxW) maxW = w;
      });
      var W = Math.max(Math.ceil(maxW) + pad * 2, 60);
      var H = Math.max(Math.ceil(y) + pad, 30);
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('width', W); svg.setAttribute('height', H);
      svg.setAttribute('style', 'display:block;max-width:100%;height:auto;');
      svg.appendChild(g);
      if (ghost) ghostifySvg(svg, getTheme());
      return svg;
    } catch (e) { return null; }
  }
  function ghostifySvg(svg, theme) {
    try {
      var paths = svg.querySelectorAll('path');
      for (var i = 0; i < paths.length; i++) {
        var p = paths[i], fill = p.getAttribute('fill');
        if (fill && fill !== 'none') {
          p.setAttribute('fill-opacity', '0.28');
          p.setAttribute('stroke', theme.addStroke);
          p.setAttribute('stroke-width', '2');
          p.setAttribute('stroke-dasharray', '5 3');
        }
      }
      svg.setAttribute('opacity', '0.92');
    } catch (e) {}
    return svg;
  }
  GC.previewDataUrl = function (xmlText, ghost) {
    var svg = renderPreviewSvg(xmlText, ghost !== false);
    if (!svg) return '';
    try {
      var s = new XMLSerializer().serializeToString(svg);
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    } catch (e) { return ''; }
  };

  // ---------- 真实积木预览：在原积木旁插入半透明临时积木（可拖动、尺寸原生正确） ----------
  function previewBlockIds() {
    return previewIds.slice();
  }
  function clearPreview() {
    if (!activeWorkspace) { previewIds = []; return; }
    for (var i = 0; i < previewIds.length; i++) {
      var b = activeWorkspace.getBlockById && activeWorkspace.getBlockById(previewIds[i]);
      if (b) { try { b.dispose(false, false); } catch (e) {} }
    }
    previewIds = [];
  }
  // 给真实积木打「幽灵」样式：半透明 + 主色虚线描边（不改 transform，尺寸/坐标交给 Blockly）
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
    // 锚点：原链首块的工作区坐标
    var anchorXY = null, chainH = 0;
    if (focusChain && focusChain.firstBlock) {
      try { anchorXY = focusChain.firstBlock.getRelativeToSurfaceXY(); } catch (e) {}
      try {
        var ar = focusChain.firstBlock.getSvgRoot && focusChain.firstBlock.getSvgRoot();
        if (ar && ar.getBoundingClientRect) chainH = ar.getBoundingClientRect().height / (ws.getScale ? ws.getScale() : 1);
      } catch (e) {}
    }
    var before = {};
    if (ws.getTopBlocks) ws.getTopBlocks(true).forEach(function (b) { before[b.id] = true; });
    inPreviewOp = true;
    try {
      Blockly.Events.setGroup(true);
      var xml = /^\s*<xml[\s>]/i.test(cand.applyXml) ? cand.applyXml :
        ('<xml xmlns="http://www.w3.org/1999/xhtml">' + cand.applyXml + '</xml>');
      Blockly.Xml.domToWorkspace(Blockly.Xml.textToDom(xml), ws);
      Blockly.Events.setGroup(false);
    } catch (e) {
      try { Blockly.Events.setGroup(false); } catch (e2) {}
    }
    var fresh = [];
    if (ws.getTopBlocks) ws.getTopBlocks(true).forEach(function (b) {
      if (!before[b.id]) fresh.push(b);
    });
    // 定位到原积木正下方（ Workspace 坐标），紧邻拼在原积木上
    if (anchorXY && fresh.length) {
      var dx = anchorXY.x - fresh[0].getRelativeToSurfaceXY().x;
      var dy = (anchorXY.y + chainH + 12) - fresh[0].getRelativeToSurfaceXY().y;
      try { fresh[0].moveBy(dx, dy); } catch (e) {}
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
  // 小框定位：贴到临时预览积木的右下角；大框：屏幕中央偏上
  function placeHost(h, cand, big) {
    var vw = window.innerWidth || document.documentElement.clientWidth || 1200;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var box = h.getBoundingClientRect ? h.getBoundingClientRect() : {width: 130, height: 40};
    var w = box.width || 130, bh = box.height || 40;
    var x, y;
    if (big) {
      x = (vw - w) / 2; y = Math.max(60, (vh - bh) / 2 - 80);
    } else {
      // 以最后一块预览积木的屏幕矩形定位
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
      // 插入/添加：不便在原积木上进行 → 引大框显示完整积木预览
      clearPreview();
      h.style.cssText = 'position:fixed;z-index:10001;display:block;box-sizing:border-box;' +
        'width:340px;max-height:460px;overflow:hidden;background:' + theme.panelBg + ';' +
        'color:' + theme.panelFg + ';border:1px solid ' + theme.border + ';border-radius:10px;' +
        'box-shadow:0 8px 24px rgba(0,0,0,.28);font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
      var pv = document.createElement('div');
      pv.style.cssText = 'padding:10px;max-height:360px;overflow:auto;background:' + theme.previewBg + ';';
      var svg = renderPreviewSvg(cand.applyXml, false);
      if (svg) pv.appendChild(svg);
      h.appendChild(pv);
      h.appendChild(buildBar(theme, cand, true));
      placeHost(h, cand, true);
    } else {
      // 替换/套用：真实积木拼在原积木旁 + 紧凑条（< 计数 ✓ > + 右上角 x）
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
      placeHost(h, cand, false);
    }
    h.style.display = 'block';
  }

  function clearGhost() {
    clearPreview();
    if (host) { host.style.display = 'none'; host.innerHTML = ''; }
  }

  // ---------- 应用：预览积木转正，落在原积木位置 ----------
  function accept() {
    if (!candidates.length || !activeWorkspace) return;
    var cand = candidates[candIndex];
    var ws = activeWorkspace;
    var xy = null;
    if (focusChain && focusChain.firstBlock) {
      try { xy = focusChain.firstBlock.getRelativeToSurfaceXY(); } catch (e) {}
    }
    inPreviewOp = true;
    try {
      Blockly.Events.setGroup(true);
      var freshBlocks = [];
      for (var i = 0; i < previewIds.length; i++) {
        var b = ws.getBlockById && ws.getBlockById(previewIds[i]);
        if (b) freshBlocks.push(b);
      }
      // 转正：去掉幽灵样式与标记
      for (var j = 0; j < freshBlocks.length; j++) {
        freshBlocks[j].__gcPreview = false;
        unmarkBlock(freshBlocks[j]);
      }
      // 若原链仍在，删除它，让补全脚本占据原位置
      if (cand.mode === 'replace' && focusChain && focusChain.blocks && focusChain.blocks.length) {
        for (var d = 0; d < focusChain.blocks.length; d++) {
          var ob = focusChain.blocks[d];
          if (ob && !ob.__gcPreview) { try { ob.dispose(false, false); } catch (e) {} }
        }
      }
      // 把转正的积木移到原积木坐标
      if (xy && freshBlocks.length) {
        var dx = xy.x - freshBlocks[0].getRelativeToSurfaceXY().x;
        var dy = xy.y - freshBlocks[0].getRelativeToSurfaceXY().y;
        try { freshBlocks[0].moveBy(dx, dy); } catch (e) {}
      }
      Blockly.Events.setGroup(false);
    } catch (e) {
      try { Blockly.Events.setGroup(false); } catch (e2) {}
    }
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
    if (block.__gcPreview) { return; } // 拖动预览积木不重新触发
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
    if (b && b.__gcPreview) return; // 预览积木的事件忽略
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
      window.addEventListener('rw:completion-rules-changed', function () {
        svgCache = {}; clearGhost();
      });
    } catch (e) {}
    setTimeout(function () {
      try {
        var w = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
        if (w && w.getSelected && w.getSelected()) onBlockEvent({blockId: w.getSelected().id});
      } catch (e) {}
    }, 1000);
  }

  // ---------- 键盘：< > / A D 切换，Tab/Enter 应用，Esc 关闭 ----------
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
