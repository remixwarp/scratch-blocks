/**
 * @license
 * Ghost Block Completion for Scratch Blocks (remixwarp fork)
 * 代码补全 / 从别人代码套过来 —— 由「rw积木XML补全库」正式条目驱动的紧凑补全。
 *
 * 触发：拖出积木后按 opcode 在规则库（localStorage，可被「代码补全」tab 编辑）检索。
 * 视觉：replace 类 = 幽灵积木直接拼在原积木链上 + 紧凑条（< ✓ > + 右上角 x）；
 *       insert 类 = 引大框显示完整积木预览。
 * 图标：线条风格 < > / 对号 ✓ / 关闭 x。应用后积木落在原积木所在位置。
 */
'use strict';

/**
 * 自包含补全系统。追加在 blockly_compressed_vertical.js 之后，
 * 通过闭包内的 Blockly 访问核心 API。规则通过 localStorage 与 gui 侧共享。
 */
(function (Blockly) {
  if (!Blockly || Blockly.GhostCompletion) return;

  var GC = {};
  Blockly.GhostCompletion = GC;

var DEFAULT_RULES = [{"id":"lib3-m2-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-a","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">i</field></block></value></block></next></block>","builtin":true},{"id":"lib3-m3-b","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>","builtin":true},{"id":"lib4-m2-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib4-m3-a","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>","builtin":true},{"id":"lib5-m2-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M2·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib5-m3-a","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M3·方案A（保留原参数）","opcode":"control_start_as_clone","mode":"replace","ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib6-m2-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib6-m3-a","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>","builtin":true},{"id":"lib7-m2-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M2·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib7-m3-a","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M3·方案A（保留原参数）","opcode":"event_whenbroadcastreceived","mode":"replace","ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>","builtin":true},{"id":"lib9-m2-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-a","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib9-m3-b","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>","builtin":true},{"id":"lib10-m2-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-a","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">res</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib10-m3-b","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>","builtin":true},{"id":"lib11-m2-a","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M2·方案A（保留原参数）","opcode":"event_whenflagclicked","mode":"replace","ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>","builtin":true},{"id":"lib11-m3-a","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M3·方案A（保留原参数）","opcode":"event_whenflagclicked","mode":"replace","ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m2-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-a","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib12-m3-b","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>","builtin":true},{"id":"lib15-m2-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">tan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m2-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-a","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案A（保留原参数）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">cos</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib15-m3-b","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3·方案B（对齐模板）","opcode":"procedures_definition","mode":"replace","ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib16-m2-a","libid":"LIB-016","title":"花纹绘制循环 · 移动距离与角度双变量递增","label":"M2·方案A（保留原参数）","opcode":"control_repeat","mode":"replace","ops":["control_repeat","motion_movesteps","data_variable","motion_turnright","data_variable","data_changevariableby","data_changevariableby","operator_mathop","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_repeat\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">400</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">atan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\">60</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value></block></next></block></next></block></next></block></statement></block>","builtin":true},{"id":"lib16-m3-a","libid":"LIB-016","title":"花纹绘制循环 · 移动距离与角度双变量递增","label":"M3·方案A（保留原参数）","opcode":"control_repeat","mode":"replace","ops":["control_repeat","motion_movesteps","data_variable","motion_turnright","data_variable","data_changevariableby","data_changevariableby","operator_mathop","data_variable"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_repeat\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">400</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">atan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\">60</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value></block></next></block></next></block></next></block></statement></block>","builtin":true},{"id":"lib17-m2-a","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案A（保留原参数）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true},{"id":"lib17-m2-b","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2·方案B（对齐模板）","opcode":"event_whenkeypressed","mode":"replace","ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"detectXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"></block>","applyXml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>","builtin":true}];

  // ---------- 规则持久化（与 gui「代码补全」tab 共享） ----------
  var RULES_KEY = 'rw:completion-rules';
  var DISABLED_KEY = 'rw:completion-rules-disabled';

  function loadRules() {
    var rules = null;
    try {
      var raw = localStorage.getItem(RULES_KEY);
      if (raw) rules = JSON.parse(raw);
    } catch (e) {}
    // 首次：用内置正式条目初始化（只写一次，之后完全由 tab 管理）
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
  var host = null;          // 紧凑条 / 大框容器（document.body 下）
  var ghostSvg = null;      // 贴在画布上的幽灵积木 SVG
  var candidates = [];
  var candIndex = 0;
  var activeWorkspace = null;
  var enabled = true;
  var focusBlockId = null;
  var dismissedKey = '';
  var scanTimer = null;
  var previewWorkspace = null;
  var svgCache = {};
  var lastAnchor = null;    // 最近一次定位（链尾积木屏幕坐标）

  // ---------- 线条风格图标（内联 SVG，stroke 随 currentColor） ----------
  function lineIcon(d, vb) {
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (vb || '0 0 24 24') + '">' +
      '<path d="' + d + '" fill="none" stroke="#000" stroke-width="2.6" ' +
      'stroke-linecap="round" stroke-linejoin="round"/></svg>');
  }
  var ICONS = {
    prev:  lineIcon('M14.5 5.5 L8 12 L14.5 18.5'),
    next:  lineIcon('M9.5 5.5 L16 12 L9.5 18.5'),
    apply: lineIcon('M4.5 12.5 L10 18 L19.5 6.5'),
    close: lineIcon('M6 6 L18 18 M18 6 L6 18')
  };

  // ---------- 主题（跟随编辑器明暗模式） ----------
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
    return {
      dark: dark,
      panelBg: themeVar('--ui-modal-background', dark ? '#1e1e1e' : '#ffffff'),
      panelFg: themeVar('--ui-modal-foreground', dark ? '#eeeeee' : '#575e75'),
      headBg: themeVar('--ui-modal-header-background', dark ? '#333333' : '#4c97ff'),
      headFg: themeVar('--ui-modal-header-foreground', '#ffffff'),
      btnBg: themeVar('--ui-secondary', dark ? '#2e2e2e' : '#eef4fc'),
      border: themeVar('--ui-primary', '#75c1c4'),
      subText: themeVar('--ui-tertiary', dark ? '#888888' : '#9aa7bd'),
      previewBg: dark ? '#252526' : '#f7f8fa',
      addStroke: themeVar('--ui-primary', '#75c1c4')
    };
  }
  function getAccentColor() { return themeVar('--ui-primary', '#75c1c4'); }

  // ---------- 工作区链工具 ----------
  function collectChains(ws) {
    var chains = [];
    var tops = ws.getTopBlocks ? ws.getTopBlocks(true) : [];
    for (var i = 0; i < tops.length; i++) {
      var b = tops[i], sig = [], blocks = [], guard = 0;
      while (b && guard++ < 200) {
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
    var chains = collectChains(ws);
    for (var i = 0; i < chains.length; i++) {
      for (var j = 0; j < chains[i].blocks.length; j++) {
        if (chains[i].blocks[j].id === blockId) return chains[i];
      }
    }
    return null;
  }

  // ---------- 检索：拖出积木 opcode -> 规则库候选 ----------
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
      if (r.opcode === opcode) matched.push(r);
      else if (r.opcode === chainFirst && opcode !== chainFirst) matched.push(r);
    }
    // 去重复（同 id）
    var seen = {}, out = [];
    for (var k = 0; k < matched.length; k++) {
      if (seen[matched[k].id]) continue;
      seen[matched[k].id] = true;
      out.push({
        id: matched[k].id, libid: matched[k].libid, title: matched[k].title,
        label: matched[k].label, opcode: matched[k].opcode, mode: matched[k].mode,
        detectXml: matched[k].detectXml, applyXml: matched[k].applyXml,
        ops: matched[k].ops || [], chain: chain
      });
    }
    // replace 优先（能直接贴原积木的排前面），insert 靠后
    out.sort(function (a, b) {
      if (a.mode === b.mode) return 0;
      return a.mode === 'replace' ? -1 : 1;
    });
    return out;
  }

  // ---------- 积木预览渲染（独立只读 workspace -> clone SVG） ----------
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

  // 暴露给 gui「代码补全」tab 的预览接口：返回可用 <img src> 的 dataURL
  GC.previewDataUrl = function (xmlText, ghost) {
    var svg = renderPreviewSvg(xmlText, ghost !== false);
    if (!svg) return '';
    try {
      var s = new XMLSerializer().serializeToString(svg);
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    } catch (e) { return ''; }
  };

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

  // ---------- 定位：锚定到链尾积木屏幕位置 ----------
  function anchorPosition(chain) {
    var fallback = {x: 120, y: 120, bottom: 160};
    if (!chain || !chain.blocks.length) return fallback;
    var last = chain.blocks[chain.blocks.length - 1];
    try {
      var svg = last.getSvgRoot && last.getSvgRoot();
      if (svg && svg.getBoundingClientRect) {
        var r = svg.getBoundingClientRect();
        if (r.width || r.height) return {x: r.left, y: r.top, bottom: r.bottom, right: r.right};
      }
    } catch (e) {}
    return fallback;
  }

  // ---------- 清理 ----------
  function clearGhost() {
    if (ghostSvg && ghostSvg.parentNode) { try { ghostSvg.parentNode.removeChild(ghostSvg); } catch (e) {} }
    ghostSvg = null;
    if (host) { host.style.display = 'none'; host.innerHTML = ''; }
    lastAnchor = null;
  }

  // ---------- 图标按钮 ----------
  function makeIconButton(iconKey, title, onClick, theme, opts) {
    opts = opts || {};
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'blocklyGhostIconBtn';
    btn.title = title;
    var size = opts.primary ? 26 : 24;
    btn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;' +
      'width:' + size + 'px;height:' + size + 'px;padding:0;margin:0;' +
      'border:1px solid ' + (opts.primary ? theme.border : 'transparent') + ';' +
      'border-radius:6px;background:' + (opts.primary ? theme.border : 'transparent') + ';' +
      'color:' + (opts.primary ? theme.headFg : theme.panelFg) + ';cursor:' + (opts.disabled ? 'default' : 'pointer') + ';' +
      (opts.disabled ? 'opacity:.32;' : '');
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

  // ---------- 幽灵积木：直接贴在链尾积木下方 ----------
  function renderInlineGhost(cand, theme) {
    if (ghostSvg && ghostSvg.parentNode) { try { ghostSvg.parentNode.removeChild(ghostSvg); } catch (e) {} }
    ghostSvg = null;
    var key = cand.id;
    var svg = svgCache[key] ? svgCache[key].cloneNode(true) : renderPreviewSvg(cand.applyXml, true);
    if (!svg) return;
    if (!svgCache[key]) { try { svgCache[key] = svg.cloneNode(true); } catch (e) {} }
    svg.setAttribute('class', 'blocklyInlineGhost');
    svg.style.cssText = 'position:fixed;z-index:9998;pointer-events:none;opacity:.85;' +
      'filter:drop-shadow(0 2px 3px rgba(0,0,0,.25));';
    document.body.appendChild(svg);
    var pos = anchorPosition(cand.chain);
    var w = parseInt(svg.getAttribute('width'), 10) || 120;
    var x = Math.max(4, pos.x || 120);
    var y = (pos.bottom || 160) + 6;
    svg.style.left = x + 'px';
    svg.style.top = y + 'px';
    lastAnchor = {x: x, y: y + (parseInt(svg.getAttribute('height'), 10) || 40) + 6, anchorX: pos.x, anchorY: pos.bottom};
  }

  // ---------- 渲染主入口 ----------
  function renderGhost() {
    if (!candidates.length) { clearGhost(); return; }
    var theme = getTheme();
    var cand = candidates[candIndex];
    var isInsert = cand.mode === 'insert';

    var h = ensureHost();
    h.innerHTML = '';

    if (isInsert) {
      // 插入/添加：引大框显示完整积木预览
      h.style.cssText = 'position:fixed;z-index:10000;display:block;box-sizing:border-box;' +
        'width:340px;max-height:440px;overflow:hidden;background:' + theme.panelBg + ';' +
        'color:' + theme.panelFg + ';border:1px solid ' + theme.border + ';border-radius:10px;' +
        'box-shadow:0 8px 24px rgba(0,0,0,.28);font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
      // 顶部标题 + 关闭
      var top = document.createElement('div');
      top.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;' +
        'padding:7px 10px;background:' + theme.headBg + ';color:' + theme.headFg + ';font-weight:600;';
      var ttl = document.createElement('span');
      ttl.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      ttl.textContent = '插入到积木中 · ' + cand.title;
      top.appendChild(ttl);
      top.appendChild(makeIconButton('close', '关闭 (Esc)', close, theme, {}));
      h.appendChild(top);
      // 预览
      var pv = document.createElement('div');
      pv.style.cssText = 'padding:10px;max-height:260px;overflow:auto;background:' + theme.previewBg + ';';
      var svg = renderPreviewSvg(cand.applyXml, false);
      if (svg) pv.appendChild(svg);
      h.appendChild(pv);
      // 底部三按钮
      h.appendChild(buildBar(theme, cand, true));
      placeHost(h, cand);
    } else {
      // 替换/套用：幽灵贴原积木 + 紧凑小框
      renderInlineGhost(cand, theme);
      h.style.cssText = 'position:fixed;z-index:10001;display:block;' +
        'background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
        'border:1px solid ' + theme.border + ';border-radius:9px;' +
        'box-shadow:0 4px 14px rgba(0,0,0,.26);padding:3px 4px;' +
        'font:13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';
      h.appendChild(buildBar(theme, cand, false));
      // 右上角关闭按钮（小）
      var xbtn = makeIconButton('close', '关闭 (Esc)', close, theme, {});
      xbtn.className = 'blocklyGhostCloseBtn';
      xbtn.style.cssText = 'position:absolute;top:-9px;right:-9px;width:19px;height:19px;' +
        'border-radius:50%;background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
        'border:1px solid ' + theme.border + ';cursor:pointer;display:flex;align-items:center;justify-content:center;';
      xbtn.firstChild.style.cssText = 'display:block;width:11px;height:11px;background-color:currentColor;' +
        '-webkit-mask-image:url("' + ICONS.close + '");mask-image:url("' + ICONS.close + '");' +
        '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center;' +
        '-webkit-mask-size:contain;mask-size:contain;';
      h.appendChild(xbtn);
      placeHost(h, cand);
    }
  }

  function buildBar(theme, cand, big) {
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;align-items:center;gap:4px;' +
      (big ? 'padding:8px 10px;border-top:1px solid ' + theme.subText + ';' : '');
    var single = candidates.length < 2;
    bar.appendChild(makeIconButton('prev', '上一个版本（← / A）', function () { cycle(-1); }, theme, {disabled: single}));
    if (!big) {
      var cnt = document.createElement('span');
      cnt.style.cssText = 'min-width:34px;text-align:center;opacity:.8;font-size:11px;';
      cnt.textContent = (candIndex + 1) + '/' + candidates.length;
      bar.appendChild(cnt);
    }
    bar.appendChild(makeIconButton('apply', '套用（Tab / Enter）', function () { accept(); }, theme, {primary: true}));
    bar.appendChild(makeIconButton('next', '下一个版本（→ / D）', function () { cycle(1); }, theme, {disabled: single}));
    return bar;
  }

  function placeHost(h, cand) {
    var vw = window.innerWidth || document.documentElement.clientWidth || 1200;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var box = h.getBoundingClientRect ? h.getBoundingClientRect() : {width: 120, height: 60};
    var w = box.width || 120, bh = box.height || 60;
    var base = lastAnchor || anchorPosition(cand.chain);
    var x = base.anchorX != null ? base.anchorX : (base.x || 120);
    var y = base.anchorY != null ? (base.anchorY + 8) : (base.y || 120);
    if (x + w > vw - 8) x = Math.max(8, vw - w - 8);
    if (y + bh > vh - 8) y = Math.max(8, (base.anchorY || y) - bh - 8);
    h.style.left = x + 'px';
    h.style.top = y + 'px';
  }

  function ensureHost() {
    if (host && host.parentNode) return host;
    host = document.createElement('div');
    host.className = 'blocklyGhostHost';
    document.body.appendChild(host);
    return host;
  }

  // ---------- 应用：在「原积木所在位置」修改 ----------
  function accept() {
    if (!candidates.length || !activeWorkspace) return;
    var cand = candidates[candIndex];
    var chain = cand.chain;
    // 记录原链首块坐标
    var xy = null;
    if (chain && chain.firstBlock) {
      try { xy = chain.firstBlock.getRelativeToSurfaceXY(); } catch (e) {}
    }
    try {
      Blockly.Events.setGroup(true);
      // replace：删除原链，在原位置插入完整套用脚本
      if (cand.mode === 'replace' && chain && chain.blocks && chain.blocks.length) {
        for (var d = 0; d < chain.blocks.length; d++) {
          try { chain.blocks[d].dispose(false, false); } catch (e) {}
        }
      }
      var dom = Blockly.Xml.textToDom('<xml xmlns="http://www.w3.org/1999/xhtml">' + cand.applyXml + '</xml>');
      var before = {};
      if (activeWorkspace.getTopBlocks) activeWorkspace.getTopBlocks(true).forEach(function (b) { before[b.id] = true; });
      Blockly.Xml.domToWorkspace(dom, activeWorkspace);
      // 把新块移动到原积木位置
      if (xy && activeWorkspace.getTopBlocks) {
        activeWorkspace.getTopBlocks(true).forEach(function (b) {
          if (!before[b.id]) { try { b.moveBy(xy.x, xy.y); } catch (e) {} }
        });
      }
      Blockly.Events.setGroup(false);
    } catch (e) {
      try { Blockly.Events.setGroup(false); } catch (e2) {}
    }
    clearGhost();
    focusBlockId = null;
    dismissedKey = '';
  }

  function close() {
    dismissedKey = focusOpcodeKey();
    clearGhost();
    focusBlockId = null;
  }
  function focusOpcodeKey() { return focusBlockId || ''; }
  function cycle(dir) {
    if (candidates.length < 2) return;
    candIndex = (candIndex + dir + candidates.length) % candidates.length;
    renderGhost();
  }

  // ---------- 扫描触发 ----------
  function scan(opts) {
    opts = opts || {};
    if (!enabled) { clearGhost(); return; }
    var ws = activeWorkspace || (Blockly.getMainWorkspace && Blockly.getMainWorkspace());
    if (!ws || (ws.options && ws.options.readOnly)) { clearGhost(); return; }
    activeWorkspace = ws;
    var block = null;
    if (focusBlockId) block = ws.getBlockById && ws.getBlockById(focusBlockId);
    if (!block && ws.getSelected && ws.getSelected()) block = ws.getSelected();
    if (!block) { clearGhost(); return; }
    var key = block.id + '|' + block.type;
    if (key === dismissedKey && !opts.force) { clearGhost(); return; }
    var cands = detectCandidates(ws, block);
    if (!cands.length) { clearGhost(); return; }
    if (key === dismissedKey && !opts.force) { clearGhost(); return; }
    candidates = cands;
    candIndex = 0;
    dismissedKey = '';
    renderGhost();
  }
  function scheduleScan(delay) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(function () { scan(); }, delay || 220);
  }
  function onBlockEvent(ev) {
    if (!enabled || !ev) return;
    var id = ev.blockId || (ev.block && ev.block.id);
    if (!id) return;
    focusBlockId = id;
    dismissedKey = '';
    clearGhost();
    scheduleScan(240);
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
        if (!enabled || !ev) return;
        var t = ev.type;
        if (t === 'endDrag' || t === 'blockDrag' || t === 'create' ||
            (t === 'drag' && !ev.isStart) || t === 'selected') {
          onBlockEvent(ev); return;
        }
        if (focusBlockId && !ev.isUiEvent) scheduleScan(320);
      });
    }
    try {
      document.addEventListener('mouseup', function () {
        if (!enabled) return;
        var ws2 = activeWorkspace || (Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        if (ws2 && ws2.getSelected && ws2.getSelected()) {
          var sel = ws2.getSelected();
          if (sel && sel.id !== focusBlockId) onBlockEvent({blockId: sel.id});
        }
      }, true);
    } catch (e) {}

    GC.scan = function () { scan({force: true}); };
    GC.getRules = function () { return loadRules(); };
    GC.setRules = function (rules) {
      saveRules(rules);
      try { localStorage.removeItem(DISABLED_KEY); } catch (e) {}
      clearGhost();
    };
    GC.setEnabled = function (v) { enabled = !!v; if (!enabled) clearGhost(); else scheduleScan(200); };
    GC.isEnabled = function () { return enabled; };
    GC.reset = function () { focusBlockId = null; dismissedKey = ''; clearGhost(); };

    // 规则被 gui「代码补全」tab 修改后立即失效缓存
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
