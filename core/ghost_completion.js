/**
 * @license
 * Ghost Block Completion for Scratch Blocks (remixwarp fork)
 * 幽灵积木代码补全系统 —— 由「rw积木XML补全库」驱动的 VS Code 风格补全。
 *
 * 触发：拖动积木后，以其 opcode 在补全库中检索「同一块积木的多种补全版本」
 *       （LIB 条目的 M1/M2/M3 + 方案 A/B/C），← → 在这些版本间切换。
 * 视觉：新增积木 = 若有若无（半透明虚线幽灵）；
 *       被替换/删除的原积木 = 半透明 + 微红 + 红色虚线；
 *       引出积木 = 当前链到幽灵预览的连接线；补全框内显示积木预览（VS Code 风格）。
 * Tab/Enter 应用（替换整条脚本） · Esc 取消 · 主题色随编辑器明暗模式自动适配。
 */

'use strict';

/**
 * 自包含补全系统。追加在 blockly_compressed_vertical.js 之后，
 * 通过闭包内的 Blockly（压缩包顶部 var Blockly）访问核心 API。
 */
(function (Blockly) {
  if (!Blockly || Blockly.GhostCompletion) return;

  var GC = {};
  Blockly.GhostCompletion = GC;

var LIB_ITEMS = [{"id":"lib1-m2-a","opcode":"event_whenflagclicked","libid":"LIB-001","title":"旗子点击 → 移到指定坐标","label":"M2 方案A·保留 80,0","variant":"M2","replace":0,"ops":["event_whenflagclicked","motion_gotoxy"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">80</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value></block></next></block>"},{"id":"lib1-m2-b","opcode":"event_whenflagclicked","libid":"LIB-001","title":"旗子点击 → 移到指定坐标","label":"M2 方案B·对齐 -80,0","variant":"M2","replace":1,"ops":["event_whenflagclicked","motion_gotoxy"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">-80</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value></block></next></block>"},{"id":"lib1-m3-a","opcode":"event_whenflagclicked","libid":"LIB-001","title":"旗子点击 → 移到指定坐标","label":"M3 方案A·保留 0,0","variant":"M3","replace":0,"ops":["event_whenflagclicked","motion_gotoxy"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value></block></next></block>"},{"id":"lib1-m3-b","opcode":"event_whenflagclicked","libid":"LIB-001","title":"旗子点击 → 移到指定坐标","label":"M3 方案B·对齐 -80,0","variant":"M3","replace":1,"ops":["event_whenflagclicked","motion_gotoxy"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">-80</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value></block></next></block>"},{"id":"lib2-m2-a","opcode":"event_whenflagclicked","libid":"LIB-002","title":"旗子点击 → 坐标 / 造型 / 循环播放声音","label":"M2 方案A·完整对齐模板","variant":"M2","replace":1,"ops":["event_whenflagclicked","motion_gotoxy","looks_switchcostumeto","control_forever","sound_playuntildone"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">stage1</field></shadow></value><next><block type=\"control_forever\"><statement name=\"SUBSTACK\"><block type=\"sound_playuntildone\"><value name=\"SOUND_MENU\"><shadow type=\"sound_sounds_menu\"><field name=\"SOUND_MENU\">bgm</field></shadow></value></block></statement></block></next></block></next></block></next></block>"},{"id":"lib2-m2-b","opcode":"event_whenflagclicked","libid":"LIB-002","title":"旗子点击 → 坐标 / 造型 / 循环播放声音","label":"M2 方案B·结构补全 + 保留脚步声","variant":"M2","replace":0,"ops":["event_whenflagclicked","motion_gotoxy","looks_switchcostumeto","control_forever","sound_playuntildone"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">stage1</field></shadow></value><next><block type=\"control_forever\"><statement name=\"SUBSTACK\"><block type=\"sound_playuntildone\"><value name=\"SOUND_MENU\"><shadow type=\"sound_sounds_menu\"><field name=\"SOUND_MENU\">脚步声</field></shadow></value></block></statement></block></next></block></next></block></next></block>"},{"id":"lib2-m2-c","opcode":"event_whenflagclicked","libid":"LIB-002","title":"旗子点击 → 坐标 / 造型 / 循环播放声音","label":"M2 方案C·仅补 gotoxy","variant":"M2","replace":0,"ops":["event_whenflagclicked","motion_gotoxy","control_forever","sound_playuntildone"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><next><block type=\"control_forever\"><statement name=\"SUBSTACK\"><block type=\"sound_playuntildone\"><value name=\"SOUND_MENU\"><shadow type=\"sound_sounds_menu\"><field name=\"SOUND_MENU\">脚步声</field></shadow></value></block></statement></block></next></block></next></block>"},{"id":"lib3-m2-a","opcode":"procedures_definition","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>"},{"id":"lib3-m3-a","opcode":"procedures_definition","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">i</field></block></value></block></next></block>"},{"id":"lib3-m3-b","opcode":"procedures_definition","libid":"LIB-003","title":"自制栈 · 压栈函数（把入参写入 stack 列表末尾）","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["procedures_definition","data_addtolist","argument_reporter_string_number"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_addtolist\"><field name=\"LIST\">stack</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value></block></next></block>"},{"id":"lib4-m2-a","opcode":"procedures_definition","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>"},{"id":"lib4-m3-a","opcode":"procedures_definition","libid":"LIB-004","title":"自制栈 · 弹栈函数（取栈顶到 popValue 再删除栈顶）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["procedures_definition","data_setvariableto","data_itemoflist","data_deleteoflist"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">popValue</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">stack</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></next></block></next></block>"},{"id":"lib5-m2-a","opcode":"control_start_as_clone","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>"},{"id":"lib5-m3-a","opcode":"control_start_as_clone","libid":"LIB-005","title":"图算法 · 顶点克隆体按坐标列表定位并显示","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["control_start_as_clone","motion_setx","data_itemoflist","motion_sety","data_itemoflist","looks_switchcostumeto","data_lengthoflist","looks_show"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_start_as_clone\"><next><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"motion_sety\"><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_itemoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">last</field></shadow></value></block></value><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\"></field></shadow><block type=\"data_lengthoflist\"><field name=\"LIST\">x</field></block></value><next><block type=\"looks_show\"></block></next></block></next></block></next></block></next></block>"},{"id":"lib6-m2-a","opcode":"event_whenbroadcastreceived","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>"},{"id":"lib6-m3-a","opcode":"event_whenbroadcastreceived","libid":"LIB-006","title":"图算法 · 收到\"初始化\"广播后统一缩小并隐藏","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenbroadcastreceived","looks_setsizeto","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"looks_hide\"></block></next></block></next></block>"},{"id":"lib7-m2-a","opcode":"event_whenbroadcastreceived","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>"},{"id":"lib7-m3-a","opcode":"event_whenbroadcastreceived","libid":"LIB-007","title":"图算法 · 初始化时依次清空坐标与邻接矩阵","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenbroadcastreceived","looks_hide","data_deleteoflist","data_deleteoflist","data_deleteoflist"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">初始化</field><next><block type=\"looks_hide\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">x</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">y</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"data_deleteoflist\"><field name=\"LIST\">邻接矩阵</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value></block></next></block></next></block></next></block></next></block>"},{"id":"lib8-m2-a","opcode":"event_whenbroadcastreceived","libid":"LIB-008","title":"接收广播 → 切换到指定造型","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenbroadcastreceived","looks_switchcostumeto"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">是欧拉图</field><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">yes</field></shadow></value></block></next></block>"},{"id":"lib8-m2-b","opcode":"event_whenbroadcastreceived","libid":"LIB-008","title":"接收广播 → 切换到指定造型","label":"M2 方案B·对齐模板","variant":"M2","replace":1,"ops":["event_whenbroadcastreceived","looks_switchcostumeto"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">当角色被双击时</field><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">opened</field></shadow></value></block></next></block>"},{"id":"lib8-m3-a","opcode":"event_whenbroadcastreceived","libid":"LIB-008","title":"接收广播 → 切换到指定造型","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenbroadcastreceived","looks_switchcostumeto"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">是哈密顿图</field><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">yes</field></shadow></value></block></next></block>"},{"id":"lib8-m3-b","opcode":"event_whenbroadcastreceived","libid":"LIB-008","title":"接收广播 → 切换到指定造型","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["event_whenbroadcastreceived","looks_switchcostumeto"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\">当角色被双击时</field><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">opened</field></shadow></value></block></next></block>"},{"id":"lib9-m2-a","opcode":"procedures_definition","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>"},{"id":"lib9-m3-a","opcode":"procedures_definition","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">-retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>"},{"id":"lib9-m3-b","opcode":"procedures_definition","libid":"LIB-009","title":"自定义函数 · 两数取大（if-else 写回 retVal）","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["procedures_definition","control_if_else","operator_gt","argument_reporter_string_number","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number","data_setvariableto","argument_reporter_string_number"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"control_if_else\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">a</field></block></value></block></statement><statement name=\"SUBSTACK2\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">b</field></block></value></block></statement></block></next></block>"},{"id":"lib10-m2-a","opcode":"procedures_definition","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>"},{"id":"lib10-m3-a","opcode":"procedures_definition","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">res</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">res</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>"},{"id":"lib10-m3-b","opcode":"procedures_definition","libid":"LIB-010","title":"自定义函数 · 累乘求幂（retVal = x ^ y）","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["procedures_definition","data_setvariableto","data_setvariableto","control_repeat","argument_reporter_string_number","data_setvariableto","operator_multiply","data_variable","data_variable","data_changevariableby"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"data_setvariableto\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\">1</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_setvariableto\"><field name=\"VARIABLE\">retVal</field><value name=\"VALUE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">i</field></block></value></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\">i</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>"},{"id":"lib11-m2-a","opcode":"event_whenflagclicked","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>"},{"id":"lib11-m3-a","opcode":"event_whenflagclicked","libid":"LIB-011","title":"主程序入口 · 调用函数后说出返回变量","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenflagclicked","procedures_call","looks_say","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"procedures_call\"><next><block type=\"looks_say\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\">retVal</field></block></value></block></next></block></next></block>"},{"id":"lib12-m2-a","opcode":"procedures_definition","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>"},{"id":"lib12-m2-b","opcode":"procedures_definition","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M2 方案B·对齐模板","variant":"M2","replace":1,"ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>"},{"id":"lib12-m3-a","opcode":"procedures_definition","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">-10</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value></block></statement></block></next></block></next></block>"},{"id":"lib12-m3-b","opcode":"procedures_definition","libid":"LIB-012","title":"随机数据准备 · 清空列表后按次数追加随机数","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["procedures_definition","data_deleteoflist","control_repeat","argument_reporter_string_number","data_addtolist","operator_random"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><next><block type=\"data_deleteoflist\"><field name=\"LIST\">随机数</field><value name=\"INDEX\"><shadow type=\"math_integer\"><field name=\"NUM\">all</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">10</field></shadow><block type=\"argument_reporter_string_number\"><field name=\"VALUE\">n</field></block></value><statement name=\"SUBSTACK\"><block type=\"data_addtolist\"><field name=\"LIST\">随机数</field><value name=\"ITEM\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"operator_random\"><value name=\"FROM\"><shadow type=\"math_number\"><field name=\"NUM\">1</field></shadow></value><value name=\"TO\"><shadow type=\"math_number\"><field name=\"NUM\">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>"},{"id":"lib13-m2-a","opcode":"event_whenflagclicked","libid":"LIB-013","title":"旗子点击 → 隐藏自己（作品复位壳）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenflagclicked","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib13-m3-a","opcode":"event_whenflagclicked","libid":"LIB-013","title":"旗子点击 → 隐藏自己（作品复位壳）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenflagclicked","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib14-m2-a","opcode":"event_whenbroadcastreceived","libid":"LIB-014","title":"接收广播 → 隐藏自己（关卡收尾块）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenbroadcastreceived","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"C[Zr|OHz}T7r^r7.2]mp\" variabletype=\"broadcast_msg\">对战开始</field><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib14-m2-b","opcode":"event_whenbroadcastreceived","libid":"LIB-014","title":"接收广播 → 隐藏自己（关卡收尾块）","label":"M2 方案B·对齐模板","variant":"M2","replace":1,"ops":["event_whenbroadcastreceived","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"C[Zr|OHz}T7r^r7.2]mp\" variabletype=\"broadcast_msg\">回答错误</field><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib14-m3-a","opcode":"event_whenbroadcastreceived","libid":"LIB-014","title":"接收广播 → 隐藏自己（关卡收尾块）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenbroadcastreceived","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"v{1/G,hve:/ICv*8M=mx\" variabletype=\"broadcast_msg\">banana</field><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib14-m3-b","opcode":"event_whenbroadcastreceived","libid":"LIB-014","title":"接收广播 → 隐藏自己（关卡收尾块）","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["event_whenbroadcastreceived","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"v{1/G,hve:/ICv*8M=mx\" variabletype=\"broadcast_msg\">回答错误</field><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib15-m2-a","opcode":"procedures_definition","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">tan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>"},{"id":"lib15-m2-b","opcode":"procedures_definition","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M2 方案B·对齐模板","variant":"M2","replace":1,"ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>"},{"id":"lib15-m3-a","opcode":"procedures_definition","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">cos</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>"},{"id":"lib15-m3-b","opcode":"procedures_definition","libid":"LIB-015","title":"绘图自定义过程 · 角度驱动的三角函数画笔","label":"M3 方案B·对齐模板","variant":"M3","replace":1,"ops":["procedures_definition","control_repeat","data_changevariableby","motion_turnright","data_variable","motion_movesteps","operator_multiply","operator_mathop","data_variable","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"procedures_definition\"><value name=\"custom_block\"><shadow type=\"procedures_prototype\"><mutation proccode=\"绘图\" argumentids=\"[]\" argumentnames=\"[]\" argumentdefaults=\"[]\" warp=\"false\"/></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">180</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">45</field></shadow></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_multiply\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">sin</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\"></field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>"},{"id":"lib16-m2-a","opcode":"control_repeat","libid":"LIB-016","title":"花纹绘制循环 · 移动距离与角度双变量递增","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["control_repeat","motion_movesteps","data_variable","motion_turnright","data_variable","data_changevariableby","data_changevariableby","operator_mathop","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">400</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">atan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\">60</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value></block></next></block></next></block></next></block></statement></block>"},{"id":"lib16-m3-a","opcode":"control_repeat","libid":"LIB-016","title":"花纹绘制循环 · 移动距离与角度双变量递增","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["control_repeat","motion_movesteps","data_variable","motion_turnright","data_variable","data_changevariableby","data_changevariableby","operator_mathop","data_variable"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">400</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field></block></value><next><block type=\"motion_turnright\"><value name=\"DEGREES\"><shadow type=\"math_number\"><field name=\"NUM\">15</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"data_changevariableby\"><field name=\"VARIABLE\" id=\"S@|B2lCdxF?+@J|f%.)f\">移动距离</field><value name=\"VALUE\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_mathop\"><field name=\"OPERATOR\">atan</field><value name=\"NUM\"><shadow type=\"math_number\"><field name=\"NUM\">60</field></shadow><block type=\"data_variable\"><field name=\"VARIABLE\" id=\"`uHpY{QU)f2/)xKTxqb@\">角度</field></block></value></block></value></block></next></block></next></block></next></block></statement></block>"},{"id":"lib17-m2-a","opcode":"event_whenkeypressed","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">5</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>"},{"id":"lib17-m2-b","opcode":"event_whenkeypressed","libid":"LIB-017","title":"按键移动 + 舞台边界钳制（反向键互斥）","label":"M2 方案B·对齐模板","variant":"M2","replace":1,"ops":["event_whenkeypressed","control_repeat_until","sensing_keypressed","motion_changexby","control_if","operator_gt","motion_xposition","motion_setx"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenkeypressed\"><field name=\"KEY_OPTION\">right arrow</field><next><block type=\"control_repeat_until\"><value name=\"CONDITION\"><block type=\"sensing_keypressed\"><value name=\"KEY_OPTION\"><shadow type=\"sensing_keyoptions\"><field name=\"KEY_OPTION\">left arrow</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"motion_xposition\"></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">240</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_setx\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>"},{"id":"lib18-m2-a","opcode":"event_whenflagclicked","libid":"LIB-018","title":"旗子点击 → 显示自己（按钮 / 道具初始登场）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenflagclicked","looks_show"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"looks_show\"></block></next></block>"},{"id":"lib18-m3-a","opcode":"event_whenflagclicked","libid":"LIB-018","title":"旗子点击 → 显示自己（按钮 / 道具初始登场）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenflagclicked","looks_show"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"looks_show\"></block></next></block>"},{"id":"lib19-m2-a","opcode":"event_whenflagclicked","libid":"LIB-019","title":"摄像头联动初始化三件套（开视频 → 设透明度 → 运动判断）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenflagclicked","videoSensing_videoToggle","videoSensing_setVideoTransparency","motion_gotoxy","control_forever","control_if","operator_gt","videoSensing_videoOn","motion_movesteps","operator_divide","videoSensing_videoOn","looks_nextcostume"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"videoSensing_videoToggle\"><value name=\"VIDEO_STATE\"><shadow type=\"videoSensing_menu_VIDEO_STATE\"><field name=\"VIDEO_STATE\">on</field></shadow></value><next><block type=\"videoSensing_setVideoTransparency\"><value name=\"TRANSPARENCY\"><shadow type=\"math_number\"><field name=\"NUM\">50</field></shadow></value><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><next><block type=\"control_forever\"><statement name=\"SUBSTACK\"><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"videoSensing_videoOn\"><value name=\"ATTRIBUTE\"><shadow type=\"videoSensing_menu_ATTRIBUTE\"><field name=\"ATTRIBUTE\">motion</field></shadow></value><value name=\"SUBJECT\"><shadow type=\"videoSensing_menu_SUBJECT\"><field name=\"SUBJECT\">this sprite</field></shadow></value></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">10</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_divide\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"videoSensing_videoOn\"><value name=\"ATTRIBUTE\"><shadow type=\"videoSensing_menu_ATTRIBUTE\"><field name=\"ATTRIBUTE\">direction</field></shadow></value><value name=\"SUBJECT\"><shadow type=\"videoSensing_menu_SUBJECT\"><field name=\"SUBJECT\">this sprite</field></shadow></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value><next><block type=\"looks_nextcostume\"></block></next></block></statement></block></statement></block></next></block></next></block></next></block></next></block>"},{"id":"lib19-m2-b","opcode":"event_whenflagclicked","libid":"LIB-019","title":"摄像头联动初始化三件套（开视频 → 设透明度 → 运动判断）","label":"M2 方案B·前缀对齐模板","variant":"M2","replace":1,"ops":["event_whenflagclicked","videoSensing_videoToggle","videoSensing_setVideoTransparency","motion_gotoxy","control_forever","control_if","operator_gt","videoSensing_videoOn","motion_movesteps","operator_divide","videoSensing_videoOn","looks_nextcostume"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"videoSensing_videoToggle\"><value name=\"VIDEO_STATE\"><shadow type=\"videoSensing_menu_VIDEO_STATE\"><field name=\"VIDEO_STATE\">on</field></shadow></value><next><block type=\"videoSensing_setVideoTransparency\"><value name=\"TRANSPARENCY\"><shadow type=\"math_number\"><field name=\"NUM\">20</field></shadow></value><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">0</field></shadow></value><next><block type=\"control_forever\"><statement name=\"SUBSTACK\"><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"videoSensing_videoOn\"><value name=\"ATTRIBUTE\"><shadow type=\"videoSensing_menu_ATTRIBUTE\"><field name=\"ATTRIBUTE\">motion</field></shadow></value><value name=\"SUBJECT\"><shadow type=\"videoSensing_menu_SUBJECT\"><field name=\"SUBJECT\">this sprite</field></shadow></value></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">10</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"motion_movesteps\"><value name=\"STEPS\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"operator_divide\"><value name=\"NUM1\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow><block type=\"videoSensing_videoOn\"><value name=\"ATTRIBUTE\"><shadow type=\"videoSensing_menu_ATTRIBUTE\"><field name=\"ATTRIBUTE\">direction</field></shadow></value><value name=\"SUBJECT\"><shadow type=\"videoSensing_menu_SUBJECT\"><field name=\"SUBJECT\">this sprite</field></shadow></value></block></value><value name=\"NUM2\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></value><next><block type=\"looks_nextcostume\"></block></next></block></statement></block></statement></block></next></block></next></block></next></block></next></block>"},{"id":"lib19-m3-a","opcode":"event_whenflagclicked","libid":"LIB-019","title":"摄像头联动初始化三件套（开视频 → 设透明度 → 运动判断）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenflagclicked","videoSensing_videoToggle","videoSensing_setVideoTransparency","control_if","operator_gt","videoSensing_videoOn","sound_playuntildone"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"videoSensing_videoToggle\"><value name=\"VIDEO_STATE\"><shadow type=\"videoSensing_menu_VIDEO_STATE\"><field name=\"VIDEO_STATE\">on</field></shadow></value><next><block type=\"videoSensing_setVideoTransparency\"><value name=\"TRANSPARENCY\"><shadow type=\"math_number\"><field name=\"NUM\">50</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"videoSensing_videoOn\"><value name=\"SUBJECT\"><shadow type=\"videoSensing_menu_SUBJECT\"><field name=\"SUBJECT\">this sprite</field></shadow></value><value name=\"ATTRIBUTE\"><shadow type=\"videoSensing_menu_ATTRIBUTE\"><field name=\"ATTRIBUTE\">motion</field></shadow></value></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">20</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"sound_playuntildone\"><value name=\"SOUND_MENU\"><shadow type=\"sound_sounds_menu\"><field name=\"SOUND_MENU\">Dog1</field></shadow></value></block></statement></block></next></block></next></block></next></block>"},{"id":"lib19-m3-b","opcode":"event_whenflagclicked","libid":"LIB-019","title":"摄像头联动初始化三件套（开视频 → 设透明度 → 运动判断）","label":"M3 方案B·前缀对齐模板","variant":"M3","replace":1,"ops":["event_whenflagclicked","videoSensing_videoToggle","videoSensing_setVideoTransparency","control_if","operator_gt","videoSensing_videoOn","sound_playuntildone"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"videoSensing_videoToggle\"><value name=\"VIDEO_STATE\"><shadow type=\"videoSensing_menu_VIDEO_STATE\"><field name=\"VIDEO_STATE\">on</field></shadow></value><next><block type=\"videoSensing_setVideoTransparency\"><value name=\"TRANSPARENCY\"><shadow type=\"math_number\"><field name=\"NUM\">20</field></shadow></value><next><block type=\"control_if\"><value name=\"CONDITION\"><block type=\"operator_gt\"><value name=\"OPERAND1\"><shadow type=\"text\"><field name=\"TEXT\"></field></shadow><block type=\"videoSensing_videoOn\"><value name=\"SUBJECT\"><shadow type=\"videoSensing_menu_SUBJECT\"><field name=\"SUBJECT\">this sprite</field></shadow></value><value name=\"ATTRIBUTE\"><shadow type=\"videoSensing_menu_ATTRIBUTE\"><field name=\"ATTRIBUTE\">motion</field></shadow></value></block></value><value name=\"OPERAND2\"><shadow type=\"text\"><field name=\"TEXT\">20</field></shadow></value></block></value><statement name=\"SUBSTACK\"><block type=\"sound_playuntildone\"><value name=\"SOUND_MENU\"><shadow type=\"sound_sounds_menu\"><field name=\"SOUND_MENU\">Dog1</field></shadow></value></block></statement></block></next></block></next></block></next></block>"},{"id":"lib20-m2-a","opcode":"event_whenbroadcastreceived","libid":"LIB-020","title":"接收广播 → 显示 → 切换造型（剧情角色出场壳）","label":"M2 方案A·保留原参数","variant":"M2","replace":0,"ops":["event_whenbroadcastreceived","looks_show","looks_switchcostumeto","motion_gotoxy","looks_setsizeto","looks_sayforsecs","control_repeat","motion_changexby","event_broadcast","looks_switchbackdropto"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"broadcastMsgId-w3\" variabletype=\"broadcast_msg\">w3</field><next><block type=\"looks_show\"><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">汽艇</field></shadow></value><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">-230</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">-75</field></shadow></value><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">70</field></shadow></value><next><block type=\"looks_sayforsecs\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\">现在来到大海上了，一起冲冲浪</field></shadow></value><value name=\"SECS\"><shadow type=\"math_number\"><field name=\"NUM\">2</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">50</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></statement><next><block type=\"event_broadcast\"><value name=\"BROADCAST_INPUT\"><shadow type=\"event_broadcast_menu\"><field name=\"BROADCAST_OPTION\" id=\"broadcastMsgId-w4\" variabletype=\"broadcast_msg\">w4</field></shadow></value><next><block type=\"looks_switchbackdropto\"><value name=\"BACKDROP\"><shadow type=\"looks_backdrops\"><field name=\"BACKDROP\">海底</field></shadow></value></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block>"},{"id":"lib20-m2-b","opcode":"event_whenbroadcastreceived","libid":"LIB-020","title":"接收广播 → 显示 → 切换造型（剧情角色出场壳）","label":"M2 方案B·前缀对齐模板","variant":"M2","replace":1,"ops":["event_whenbroadcastreceived","looks_show","looks_switchcostumeto","motion_gotoxy","looks_setsizeto","looks_sayforsecs","control_repeat","motion_changexby","event_broadcast","looks_switchbackdropto"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"broadcastMsgId-w3\" variabletype=\"broadcast_msg\">出现飞龙</field><next><block type=\"looks_show\"><next><block type=\"looks_switchcostumeto\"><value name=\"COSTUME\"><shadow type=\"looks_costume\"><field name=\"COSTUME\">dragon-b</field></shadow></value><next><block type=\"motion_gotoxy\"><value name=\"X\"><shadow type=\"math_number\"><field name=\"NUM\">-230</field></shadow></value><value name=\"Y\"><shadow type=\"math_number\"><field name=\"NUM\">-75</field></shadow></value><next><block type=\"looks_setsizeto\"><value name=\"SIZE\"><shadow type=\"math_number\"><field name=\"NUM\">70</field></shadow></value><next><block type=\"looks_sayforsecs\"><value name=\"MESSAGE\"><shadow type=\"text\"><field name=\"TEXT\">现在来到大海上了，一起冲冲浪</field></shadow></value><value name=\"SECS\"><shadow type=\"math_number\"><field name=\"NUM\">2</field></shadow></value><next><block type=\"control_repeat\"><value name=\"TIMES\"><shadow type=\"math_whole_number\"><field name=\"NUM\">50</field></shadow></value><statement name=\"SUBSTACK\"><block type=\"motion_changexby\"><value name=\"DX\"><shadow type=\"math_number\"><field name=\"NUM\">10</field></shadow></value></block></statement><next><block type=\"event_broadcast\"><value name=\"BROADCAST_INPUT\"><shadow type=\"event_broadcast_menu\"><field name=\"BROADCAST_OPTION\" id=\"broadcastMsgId-w4\" variabletype=\"broadcast_msg\">w4</field></shadow></value><next><block type=\"looks_switchbackdropto\"><value name=\"BACKDROP\"><shadow type=\"looks_backdrops\"><field name=\"BACKDROP\">海底</field></shadow></value></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block>"},{"id":"lib20-m3-a","opcode":"event_whenbroadcastreceived","libid":"LIB-020","title":"接收广播 → 显示 → 切换造型（剧情角色出场壳）","label":"M3 方案A·保留原参数","variant":"M3","replace":0,"ops":["event_whenbroadcastreceived","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"v{1/G,hve:/ICv*8M=mx\" variabletype=\"broadcast_msg\">banana</field><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib20-m3-b","opcode":"event_whenbroadcastreceived","libid":"LIB-020","title":"接收广播 → 显示 → 切换造型（剧情角色出场壳）","label":"M3 方案B·前缀对齐模板","variant":"M3","replace":1,"ops":["event_whenbroadcastreceived","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenbroadcastreceived\"><field name=\"BROADCAST_OPTION\" id=\"v{1/G,hve:/ICv*8M=mx\" variabletype=\"broadcast_msg\">出现飞龙</field><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib21-a","opcode":"event_whenflagclicked","libid":"LIB-021","title":"裸事件头 → 补齐首个动作（未完成链的补全）","label":"M1 方案A·绿旗 → 隐藏","variant":"M1","replace":0,"ops":["event_whenflagclicked","looks_hide"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"looks_hide\"></block></next></block>"},{"id":"lib21-b","opcode":"event_whenflagclicked","libid":"LIB-021","title":"裸事件头 → 补齐首个动作（未完成链的补全）","label":"M1 方案B·绿旗 → 显示","variant":"M1","replace":0,"ops":["event_whenflagclicked","looks_show"],"xml":"<block xmlns=\"http://www.w3.org/1999/xhtml\" type=\"event_whenflagclicked\"><next><block type=\"looks_show\"></block></next></block>"}];
  // 按起始 opcode 建立索引：同一块积木 -> 多种补全版本
  var LIB_BY_OPCODE = {};
  for (var _i = 0; _i < LIB_ITEMS.length; _i++) {
    var _it = LIB_ITEMS[_i];
    (LIB_BY_OPCODE[_it.opcode] || (LIB_BY_OPCODE[_it.opcode] = [])).push(_it);
  }

  // ---------- 状态 ----------
  var host = null;              // 浮层容器（document.body 下）
  var shownChainMarker = null;  // 工作区中「被替换/删除」原积木上叠加的标记元素
  var candidates = [];          // 当前积木的一组补全版本 [{id,label,xml,ops,replace,...}]
  var candIndex = 0;
  var activeWorkspace = null;
  var enabled = true;
  var dismissedKey = '';
  var scanTimer = null;
  var svgCache = {};            // 方案 id -> 预览 SVG 克隆
  var focusBlockId = null;      // 最近拖动的积木 id
  var focusOpcode = '';         // 最近拖动积木的 opcode
  var previewWorkspace = null;  // 独立只读 workspace（对齐 xml.html）

  // ---------- 编辑器自带图标（scratch-gui），mask 内联，颜色随 currentColor ----------
  var ICONS = {
    prev: 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M10.1575922,16.994103 C9.84650021,16.994103 9.55614768,16.8751967 9.34045723,16.6608889 L4.99899559,12.3194272 C4.66301623,11.9627084 4.57314521,11.4621959 4.75980041,11.0321977 C4.94507298,10.6021994 5.35433178,10.3367342 5.82857425,10.3367342 L7.47528788,10.3367342 L8.31454496,4.29463633 C8.43483386,3.36965613 9.23952516,2.6658969 10.1866275,2.6658969 C10.2682027,2.6658969 10.3511606,2.67142742 10.4327358,2.68110584 C11.2872018,2.81522106 11.9467168,3.48164924 12.0504142,4.30154948 L12.9117934,10.3367342 L14.4866102,10.3367342 C14.9663832,10.3367342 15.3936162,10.618791 15.5747408,11.0543198 C15.7558655,11.4926138 15.6576987,11.9779173 15.3161888,12.3194272 L10.9747272,16.6608889 C10.7590367,16.8751967 10.4686842,16.994103 10.1575922,16.994103" transform="translate(10.164103, 9.830000) rotate(-270.000000) translate(-10.164103, -9.830000)"/></svg>'
    ),
    next: 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M10.1575922,16.994103 C9.84650021,16.994103 9.55614768,16.8751967 9.34045723,16.6608889 L4.99899559,12.3194272 C4.66301623,11.9627084 4.57314521,11.4621959 4.75980041,11.0321977 C4.94507298,10.6021994 5.35433178,10.3367342 5.82857425,10.3367342 L7.47528788,10.3367342 L8.31454496,4.29463633 C8.43483386,3.36965613 9.23952516,2.6658969 10.1866275,2.6658969 C10.2682027,2.6658969 10.3511606,2.67142742 10.4327358,2.68110584 C11.2872018,2.81522106 11.9467168,3.48164924 12.0504142,4.30154948 L12.9117934,10.3367342 L14.4866102,10.3367342 C14.9663832,10.3367342 15.3936162,10.618791 15.5747408,11.0543198 C15.7558655,11.4926138 15.6576987,11.9779173 15.3161888,12.3194272 L10.9747272,16.6608889 C10.7590367,16.8751967 10.4686842,16.994103 10.1575922,16.994103" transform="translate(10.164103, 9.830000) rotate(-90.000000) translate(-10.164103, -9.830000)"/></svg>'
    ),
    apply: 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 12"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.1715 11.403C4.74533 11.403 4.31916 11.2398 3.99453 10.9152L0.798242 7.71892C0.147331 7.06801 0.147331 6.01589 0.798242 5.36498C1.44915 4.71407 2.50127 4.71407 3.15218 5.36498L5.1715 7.38431L11.4692 1.08828C12.1184 0.43737 13.1722 0.43737 13.8231 1.08828C14.4724 1.73753 14.4724 2.7913 13.8231 3.44222L6.34847 10.9152C6.02384 11.2398 5.59767 11.403 5.1715 11.403Z"/></svg>'
    )
  };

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
  // 主题配色：浅色/深色自动适配；新增=主题色虚线，替换/删除=微红
  function getTheme() {
    var dark = isDarkTheme();
    return {
      dark: dark,
      panelBg: themeVar('--ui-modal-background', dark ? '#1e1e1e' : '#ffffff'),
      panelFg: themeVar('--ui-modal-foreground', dark ? '#eeeeee' : '#575e75'),
      headBg: themeVar('--ui-modal-header-background', dark ? '#333333' : '#4c97ff'),
      headFg: themeVar('--ui-modal-header-foreground', '#ffffff'),
      btnBg: themeVar('--ui-secondary', dark ? '#2e2e2e' : '#e9f1fc'),
      border: themeVar('--ui-primary', '#75c1c4'),
      subText: themeVar('--ui-tertiary', dark ? '#888888' : '#8c9bb5'),
      selectionBg: themeVar('--ui-primary', dark ? '#094771' : '#cce5ff'),
      selectionFg: themeVar('--ui-modal-header-foreground', dark ? '#ffffff' : '#1a1a1a'),
      previewBg: dark ? '#252526' : '#f7f8fa',
      addStroke: themeVar('--ui-primary', '#75c1c4'),   // 若有若无（添加）
      delStroke: '#e53935',                              // 红色虚线（替换/删除）
      delTint: dark ? 'rgba(229,57,53,0.28)' : 'rgba(229,57,53,0.16)'
    };
  }
  function getAccentColor() {
    return themeVar('--ui-primary', '#75c1c4');
  }

  // 收集主工作区顶层链（沿 next）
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

  // 找到包含 blockId 的链；子块向上追溯到顶层
  function findChainForBlock(ws, blockId) {
    if (!blockId) return null;
    var chains = collectChains(ws);
    for (var i = 0; i < chains.length; i++) {
      for (var j = 0; j < chains[i].blocks.length; j++) {
        if (chains[i].blocks[j].id === blockId) return chains[i];
      }
    }
    var blk = ws.getBlockById && ws.getBlockById(blockId);
    if (blk) {
      var guard = 0;
      while (blk.getParent && blk.getParent() && guard++ < 100) blk = blk.getParent();
      for (var k = 0; k < chains.length; k++) {
        if (chains[k].firstBlock && chains[k].firstBlock.id === blk.id) return chains[k];
      }
    }
    return null;
  }
  function chainIdentity(chain) {
    if (!chain || !chain.firstBlock) return '';
    return chain.firstBlock.id + '|' + chain.sig.join('>');
  }

  // ---------- 补全检索：同一积木的多种补全版本 ----------
  // 以「拖动块的 opcode」为主键，取补全库中所有以该 opcode 起始的条目方案。
  // 若该 opcode 无条目，则用其所在链的前缀（首块 opcode）兜底。
  function detectCandidates(ws, focusBlock) {
    var opcode = focusBlock ? focusBlock.type : '';
    var chain = findChainForBlock(ws, focusBlock ? focusBlock.id : '');
    var chainFirst = chain && chain.firstBlock ? chain.firstBlock.type : '';
    var picked = [];
    // 1) 精确匹配拖动块 opcode（这就是用户要的「同一块积木的多种补全」）
    if (opcode && LIB_BY_OPCODE[opcode]) picked = LIB_BY_OPCODE[opcode].slice();
    // 2) 兜底：匹配链首 opcode
    if (!picked.length && chainFirst && chainFirst !== opcode && LIB_BY_OPCODE[chainFirst]) {
      picked = LIB_BY_OPCODE[chainFirst].slice();
    }
    // 3) 再兜底：拖动块是链中一环，匹配链 sig 第 2/3 个 opcode（如 gotoxy 等）
    if (!picked.length && chain) {
      for (var s = 1; s < chain.sig.length && !picked.length; s++) {
        if (LIB_BY_OPCODE[chain.sig[s]]) picked = LIB_BY_OPCODE[chain.sig[s]].slice();
      }
    }
    // 去重（按 id），并挂上 chain
    var seen = {}, out = [];
    for (var i = 0; i < picked.length; i++) {
      var it = picked[i];
      if (seen[it.id]) continue;
      seen[it.id] = true;
      out.push({
        id: it.id, label: it.label, title: it.title, libid: it.libid,
        xml: it.xml, ops: it.ops, replace: it.replace,
        opcode: it.opcode, chain: chain
      });
    }
    // 排序：库序（保留原参数方案在前，替换方案在后）
    out.sort(function (a, b) { return a.replace - b.replace; });
    return out;
  }

  // ---------- 积木预览（对齐 xml.html：独立只读 workspace 渲染 + clone 顶层块 SVG） ----------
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

  function renderCandidateSvg(xmlText) {
    var pw = ensurePreviewWorkspace();
    if (!pw) return null;
    var clone = null;
    try {
      pw.clear();
      var xml = /^\s*<xml[\s>]/i.test(xmlText) ? xmlText : ('<xml xmlns="http://www.w3.org/1999/xhtml">' + xmlText + '</xml>');
      var dom = Blockly.Xml.textToDom(xml);
      Blockly.Xml.domToWorkspace(dom, pw);
      var roots = [];
      (pw.getTopBlocks ? pw.getTopBlocks(false) : []).forEach(function (b) {
        var r = b.getSvgRoot && b.getSvgRoot();
        if (r && r.parentNode && r.getAttribute && r.getAttribute('transform')) roots.push(r);
      });
      if (!roots.length) return null;
      var pad = 10, minGap = 10, cursorY = 0, totalW = 0;
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      roots.forEach(function (r) {
        var c = r.cloneNode(true);
        var bb; try { bb = r.getBBox(); } catch (e) { bb = {x:0,y:0,width:0,height:0}; }
        var w = Math.max(bb.width || 0, 40), h = Math.max(bb.height || 0, 24);
        c.setAttribute('transform', 'translate(' + (pad - (bb.x || 0)) + ', ' + (cursorY + pad - (bb.y || 0)) + ')');
        g.appendChild(c);
        cursorY += h + minGap;
        if (w > totalW) totalW = w;
      });
      var W = Math.max(Math.ceil(totalW) + pad * 2, 80);
      var H = Math.max(Math.ceil(cursorY) + pad, 40);
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      svg.setAttribute('width', W);
      svg.setAttribute('height', H);
      svg.setAttribute('style', 'display:block;max-width:100%;height:auto;');
      svg.appendChild(g);
      clone = svg;
    } catch (e) { clone = null; }
    return clone;
  }

  // 对预览 SVG 做「若有若无（添加）」处理：半透明填充 + 主题色虚线描边
  function ghostifySvg(svg, theme) {
    try {
      var paths = svg.querySelectorAll('path');
      for (var i = 0; i < paths.length; i++) {
        var p = paths[i], fill = p.getAttribute('fill');
        if (fill && fill !== 'none') {
          p.setAttribute('fill-opacity', '0.35');
          p.setAttribute('stroke', theme.addStroke);
          p.setAttribute('stroke-width', '2');
          p.setAttribute('stroke-dasharray', '5 3');
        }
      }
      svg.setAttribute('opacity', '0.9');
    } catch (e) {}
    return svg;
  }

  // 把「被替换/删除」的原积木标成微红半透明 + 红色虚线（视觉语义，不真正删块）
  function markReplacedBlocks(chain, theme) {
    clearReplacedMarks();
    if (!chain || !chain.blocks || !chain.blocks.length) return;
    var canvas = activeWorkspace && activeWorkspace.getCanvas ? activeWorkspace.getCanvas() : null;
    if (!canvas) return;
    var scale = activeWorkspace.getScale ? activeWorkspace.getScale() : 1;
    var origin = canvas.getBoundingClientRect && canvas.getBoundingClientRect();
    if (!origin) return;
    // 标出链尾 1~2 块（将被新方案覆盖的部分）
    var start = Math.max(0, chain.blocks.length - 2);
    for (var i = start; i < chain.blocks.length; i++) {
      var b = chain.blocks[i];
      var svg = b.getSvgRoot && b.getSvgRoot();
      if (!svg) continue;
      try {
        var paths = svg.querySelectorAll('path');
        for (var p = 0; p < paths.length; p++) {
          var el = paths[p], fill = el.getAttribute('fill');
          if (fill && fill !== 'none') {
            if (!el.getAttribute('data-gc-fill')) {
              el.setAttribute('data-gc-fill', fill);
              var _s0 = el.getAttribute('stroke');
              el.setAttribute('data-gc-stroke0', _s0 === null ? '__none__' : _s0);
            }
            el.setAttribute('fill', theme.delTint);
            el.setAttribute('stroke', theme.delStroke);
            el.setAttribute('stroke-width', '2');
            el.setAttribute('stroke-dasharray', '4 3');
          }
        }
      } catch (e) {}
      // 右上角红色「×」删除标记
      try {
        var rect = svg.getBoundingClientRect();
        var badge = document.createElement('div');
        badge.className = 'blocklyGhostDelBadge';
        badge.textContent = '×';
        badge.style.cssText = 'position:fixed;z-index:10001;pointer-events:none;' +
          'width:18px;height:18px;line-height:16px;text-align:center;border-radius:50%;' +
          'background:' + theme.delStroke + ';color:#fff;font:700 14px/16px sans-serif;' +
          'box-shadow:0 1px 4px rgba(0,0,0,.3);';
        badge.style.left = (rect.right - 8) + 'px';
        badge.style.top = (rect.top - 8) + 'px';
        document.body.appendChild(badge);
        (shownChainMarker || (shownChainMarker = [])).push(badge);
      } catch (e) {}
    }
  }
  function clearReplacedMarks() {
    if (shownChainMarker) {
      for (var i = 0; i < shownChainMarker.length; i++) {
        try { shownChainMarker[i].parentNode.removeChild(shownChainMarker[i]); } catch (e) {}
      }
    }
    shownChainMarker = null;
    // 还原积木着色
    if (activeWorkspace) {
      var tops = activeWorkspace.getTopBlocks ? activeWorkspace.getTopBlocks(true) : [];
      var walk = function (b) {
        try {
          var svg = b.getSvgRoot && b.getSvgRoot();
          if (svg) {
            var paths = svg.querySelectorAll('path[data-gc-fill]');
            for (var i = 0; i < paths.length; i++) {
              var el = paths[i];
              el.setAttribute('fill', el.getAttribute('data-gc-fill'));
              el.removeAttribute('data-gc-fill');
              el.removeAttribute('stroke-dasharray');
              el.removeAttribute('stroke-width');
              var _s0 = el.getAttribute('data-gc-stroke0');
              if (_s0 === '__none__' || _s0 === null) el.removeAttribute('stroke');
              else if (_s0 !== null) el.setAttribute('stroke', _s0);
              el.removeAttribute('data-gc-stroke0');
            }
          }
        } catch (e) {}
        var kids = [];
        try { kids = b.getChildren ? b.getChildren() : []; } catch (e) {}
        for (var k = 0; k < kids.length; k++) walk(kids[k]);
      };
      for (var t = 0; t < tops.length; t++) walk(tops[t]);
    }
  }

  // ---------- 面板渲染 ----------
  function ensureHost() {
    if (host && host.parentNode) return host;
    host = document.createElement('div');
    host.className = 'blocklyGhostHost';
    document.body.appendChild(host);
    return host;
  }

  // 图标按钮
  function makeIconButton(iconKey, title, onClick, theme, primary, disabled) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'blocklyGhostBtn';
    btn.title = title;
    var textColor = primary ? theme.headFg : theme.panelFg;
    var bg = primary ? theme.headBg : theme.btnBg;
    btn.style.cssText = 'flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;' +
      'min-width:0;padding:8px 10px;cursor:' + (disabled ? 'default' : 'pointer') + ';' +
      'border:1px solid ' + (primary ? theme.headBg : theme.subText) + ';border-radius:7px;' +
      'background:' + bg + ';color:' + textColor + ';' +
      'font:600 13px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;' +
      (disabled ? 'opacity:.4;' : '');
    var span = document.createElement('span');
    var url = ICONS[iconKey];
    span.style.cssText = 'flex:0 0 auto;width:16px;height:16px;background-color:currentColor;' +
      '-webkit-mask-image:url("' + url + '");mask-image:url("' + url + '");' +
      '-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;' +
      '-webkit-mask-position:center;mask-position:center;' +
      '-webkit-mask-size:contain;mask-size:contain;';
    btn.appendChild(span);
    if (iconKey === 'apply') {
      var t = document.createElement('span');
      t.textContent = '应用'; t.style.cssText = 'white-space:nowrap;';
      btn.appendChild(t);
    }
    btn.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
    if (!disabled) {
      btn.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        try { onClick(); } catch (err) {}
      });
    }
    return btn;
  }

  function anchorPosition(chain) {
    var fallback = {x: 120, y: 120};
    if (!chain || !chain.blocks.length) return fallback;
    // 锚定到拖动块（或链尾块）的屏幕位置
    var last = chain.blocks[chain.blocks.length - 1];
    try {
      var svg = last.getSvgRoot && last.getSvgRoot();
      if (svg && svg.getBoundingClientRect) {
        var r = svg.getBoundingClientRect();
        if (r.width || r.height) return {x: Math.max(8, r.left), y: Math.max(8, r.bottom + 6)};
      }
    } catch (e) {}
    return fallback;
  }

  function renderGhost() {
    if (!candidates.length) { clearGhost(); return; }
    var theme = getTheme();
    var cand = candidates[candIndex];
    var h = ensureHost();
    h.innerHTML = '';
    var idx = candIndex + 1, total = candidates.length;

    h.style.cssText = 'position:fixed;z-index:10000;pointer-events:auto;display:none;' +
      'box-sizing:border-box;width:330px;max-height:420px;overflow:hidden;' +
      'background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
      'border:1px solid ' + theme.border + ';border-radius:8px;' +
      'box-shadow:0 8px 24px rgba(0,0,0,.28);' +
      'font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';

    // VSCode  Kopf：候选列表（同一积木的多个补全版本）
    var list = document.createElement('div');
    list.className = 'blocklyGhostList';
    list.style.cssText = 'max-height:120px;overflow:auto;padding:4px 0;border-bottom:1px solid ' + theme.subText + ';';
    candidates.forEach(function (c, i) {
      var row = document.createElement('div');
      var active = (i === candIndex);
      row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:5px 12px;cursor:pointer;' +
        'background:' + (active ? theme.selectionBg : 'transparent') + ';' +
        'color:' + (active ? theme.selectionFg : theme.panelFg) + ';';
      var icon = document.createElement('span');
      icon.style.cssText = 'flex:0 0 auto;width:12px;height:12px;border-radius:3px;' +
        'background:' + (c.replace ? theme.delStroke : (active ? theme.headFg : theme.border)) + ';opacity:.9;';
      row.appendChild(icon);
      var name = document.createElement('span');
      name.style.cssText = 'flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      name.textContent = c.label;
      row.appendChild(name);
      var num = document.createElement('span');
      num.style.cssText = 'flex:0 0 auto;opacity:.6;font-size:11px;';
      num.textContent = (i + 1);
      row.appendChild(num);
      (function (ni) {
        row.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
        row.addEventListener('click', function (e) {
          e.preventDefault(); e.stopPropagation();
          candIndex = ni; renderGhost();
        });
      })(i);
      list.appendChild(row);
    });
    h.appendChild(list);

    // 详情头：候选名 + 计数 + 替换/添加标记
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;' +
      'padding:6px 12px;background:' + theme.headBg + ';color:' + theme.headFg + ';' +
      'font-weight:600;font-size:12px;';
    var headTitle = document.createElement('span');
    headTitle.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    headTitle.textContent = cand.title + ' · ' + cand.label;
    head.appendChild(headTitle);
    var counter = document.createElement('span');
    counter.style.cssText = 'flex:0 0 auto;opacity:.9;font-size:11px;';
    counter.textContent = idx + ' / ' + total;
    head.appendChild(counter);
    h.appendChild(head);

    // 积木预览区（框内积木预览，对齐 xml.html）
    var preview = document.createElement('div');
    preview.style.cssText = 'position:relative;padding:10px 12px;min-height:52px;max-height:230px;overflow:auto;' +
      'background:' + theme.previewBg + ';';
    var svg = null;
    if (svgCache[cand.id]) svg = svgCache[cand.id].cloneNode(true);
    else {
      svg = renderCandidateSvg(cand.xml);
      if (svg) { try { svgCache[cand.id] = svg.cloneNode(true); } catch (e) {} }
    }
    if (svg) preview.appendChild(ghostifySvg(svg, theme));
    else {
      var tip0 = document.createElement('span');
      tip0.style.cssText = 'opacity:.7;font-size:12px;';
      tip0.textContent = '预览不可用';
      preview.appendChild(tip0);
    }
    h.appendChild(preview);

    // 图例：若有若无=添加 / 微红虚线=替换删除
    var legend = document.createElement('div');
    legend.style.cssText = 'display:flex;gap:14px;padding:6px 12px 2px;font-size:11px;opacity:.85;';
    legend.innerHTML = '<span style="color:' + theme.addStroke + '">┄ 若有若无 = 添加</span>' +
      '<span style="color:' + theme.delStroke + '">┄ 微红虚线 = 替换/删除</span>';
    h.appendChild(legend);

    // 底部图标按钮
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:6px;padding:8px 12px 6px;border-top:1px solid ' + theme.subText + ';';
    var single = total < 2;
    bar.appendChild(makeIconButton('prev', '上一个版本（← / A）', function () { cycle(-1); }, theme, false, single));
    bar.appendChild(makeIconButton('apply', '应用补全（Tab / Enter）', function () { accept(); }, theme, true, false));
    bar.appendChild(makeIconButton('next', '下一个版本（→ / D）', function () { cycle(1); }, theme, false, single));
    h.appendChild(bar);

    var tip = document.createElement('div');
    tip.style.cssText = 'padding:0 12px 8px;text-align:center;font-size:11px;opacity:.75;color:' + theme.panelFg + ';';
    tip.textContent = '← → 切换补全版本 · Tab 应用 · Esc 取消';
    h.appendChild(tip);

    // 定位到拖动块下方，并绘制「引出连接线」指向面板
    var pos = anchorPosition(cand.chain);
    var vw = window.innerWidth || document.documentElement.clientWidth || 1200;
    var vh = window.innerHeight || document.documentElement.clientHeight || 800;
    var pw = 330, ph = 400;
    if (pos.x + pw > vw - 8) pos.x = Math.max(8, vw - pw - 8);
    if (pos.y + ph > vh - 8) pos.y = Math.max(8, pos.y - ph - 40);
    h.style.left = pos.x + 'px';
    h.style.top = pos.y + 'px';
    h.style.display = 'block';

    // 替换/删除积木标红（视觉语义）
    if (cand.replace) markReplacedBlocks(cand.chain, theme);
    else clearReplacedMarks();

    drawConnector(pos);
  }

  // 引出连接线：从被拖动积木到补全面板顶部的虚线
  var connectorEl = null;
  function drawConnector(pos) {
    if (connectorEl && connectorEl.parentNode) connectorEl.parentNode.removeChild(connectorEl);
    connectorEl = null;
    if (!candidates.length || !candidates[candIndex].chain) return;
    try {
      var anchor = anchorPosition(candidates[candIndex].chain);
      var x1 = anchor.x + 24, y1 = anchor.y - 4;
      var x2 = pos.x + 24, y2 = pos.y;
      if (Math.abs(y2 - y1) < 6) return;
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:9999;';
      var line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      var midY = (y1 + y2) / 2;
      line.setAttribute('d', 'M ' + x1 + ' ' + y1 + ' C ' + x1 + ' ' + midY + ', ' + x2 + ' ' + midY + ', ' + x2 + ' ' + y2);
      line.setAttribute('fill', 'none');
      line.setAttribute('stroke', getAccentColor());
      line.setAttribute('stroke-width', '2');
      line.setAttribute('stroke-dasharray', '5 4');
      line.setAttribute('opacity', '0.7');
      svg.appendChild(line);
      document.body.appendChild(svg);
      connectorEl = svg;
    } catch (e) {}
  }

  function clearGhost() {
    if (host) { host.style.display = 'none'; host.innerHTML = ''; }
    if (connectorEl && connectorEl.parentNode) connectorEl.parentNode.removeChild(connectorEl);
    connectorEl = null;
    clearReplacedMarks();
  }

  // ---------- 应用补全（替换整条脚本） ----------
  function accept() {
    if (!candidates.length || !activeWorkspace) return;
    var cand = candidates[candIndex];
    var chain = cand.chain;
    try {
      Blockly.Events.setGroup(true);
      // 补全库的「补全后完整代码」是从帽子积木开始的整条脚本。
      // 若当前链首块 opcode 与候选一致 -> 删除原链，插入完整新链（体现替换/删除）。
      if (chain && chain.blocks && chain.blocks.length &&
          chain.firstBlock && chain.firstBlock.type === cand.opcode) {
        for (var d = 0; d < chain.blocks.length; d++) {
          try { chain.blocks[d].dispose(false, false); } catch (e) {}
        }
      }
      var dom = Blockly.Xml.textToDom('<xml xmlns="http://www.w3.org/1999/xhtml">' + cand.xml + '</xml>');
      Blockly.Xml.domToWorkspace(dom, activeWorkspace);
      Blockly.Events.setGroup(false);
    } catch (e) {
      try { Blockly.Events.setGroup(false); } catch (e2) {}
    }
    clearGhost();
    focusBlockId = null;
    dismissedKey = '';
  }

  function cancel() {
    // 记住当前焦点块 key，Esc 后不再对它弹出（重新拖动其他块会清空 dismissedKey）
    dismissedKey = focusOpcode;
    clearGhost();
    focusBlockId = null;
  }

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
    // 兜底：无焦点块时取当前选中块
    if (!block && ws.getSelected && ws.getSelected()) block = ws.getSelected();
    if (!block) { clearGhost(); return; }

    var opcode = block.type || '';
    var key = opcode + '|' + block.id;
    if (key === dismissedKey && !opts.force) { clearGhost(); return; }

    var cands = detectCandidates(ws, block);
    if (!cands.length) { clearGhost(); return; }
    if (key === focusOpcode && candidates.length && !opts.force) {
      // 同一次拖动已经渲染，不重复
      if (host && host.style.display === 'block') return;
    }
    candidates = cands;
    candIndex = 0;
    focusOpcode = key;
    renderGhost();
  }

  function scheduleScan(delay) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(function () { scan(); }, delay || 220);
  }

  // 拖动/选中积木 -> 设为焦点并扫描
  function onBlockEvent(ev) {
    if (!enabled || !ev) return;
    var id = ev.blockId || (ev.block && ev.block.id);
    if (!id) return;
    // 拖动结束 / 创建 / 移动 / 选中 都作为触发
    focusBlockId = id;
    dismissedKey = '';
    clearGhost();
    scheduleScan(240);
  }

  // ---------- 安装钩子 ----------
  function install() {
    if (GC.installed) return;
    GC.installed = true;
    var ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
    if (ws && ws.options && ws.options.ghostCompletion) {
      var cfg = ws.options.ghostCompletion;
      if (typeof cfg.enabled === 'boolean') enabled = cfg.enabled;
    }
    if (ws && ws.addChangeListener) {
      ws.addChangeListener(function (ev) {
        if (!enabled || !ev) return;
        var t = ev.type;
        // Blockly 拖动结束 = drag(isStart false) / endDrag / move；新建 = create；选中 = selected
        if (t === 'endDrag' || t === 'blockDrag' || t === 'create' ||
            (t === 'drag' && !ev.isStart) ||
            (t === 'move' && ev.isUiEvent !== true)) {
          onBlockEvent(ev);
          return;
        }
        // 其他结构变化：若已有框则按新链刷新
        if (ev.isUiEvent || t === 'selected') {
          if (t === 'selected' && ev.blockId) onBlockEvent(ev);
          return;
        }
        if (focusBlockId) scheduleScan(300);
      });
    }
    // 全局鼠标抬起兜底（拖动结束一定会 mouseup）
    try {
      document.addEventListener('mouseup', function (e) {
        if (!enabled) return;
        var ws2 = activeWorkspace || (Blockly.getMainWorkspace && Blockly.getMainWorkspace());
        if (ws2 && ws2.getSelected && ws2.getSelected()) {
          var sel = ws2.getSelected();
          if (sel && sel.type && sel.type !== focusOpcode) onBlockEvent({blockId: sel.id});
        }
      }, true);
    } catch (e) {}

    GC.scan = function () { scan({force: true}); };
    GC.setEnabled = function (v) {
      enabled = !!v;
      if (!enabled) clearGhost(); else scheduleScan(200);
    };
    GC.isEnabled = function () { return enabled; };
    GC.reset = function () {
      focusBlockId = null; focusOpcode = ''; dismissedKey = ''; clearGhost();
    };
    // 首次延迟：选中块或首块扫描
    setTimeout(function () {
      try {
        var ws3 = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
        if (!ws3) return;
        var sel = ws3.getSelected && ws3.getSelected();
        if (sel) onBlockEvent({blockId: sel.id});
      } catch (e) {}
    }, 1000);
  }

  // ---------- 键盘：← → / A D 切换，Tab/Enter 应用，Esc 取消 ----------
  var origKeyDown = Blockly.onKeyDown_;
  Blockly.onKeyDown_ = function (e) {
    if (enabled && candidates.length) {
      var code = e.keyCode;
      if (code === 37 || code === 65) { e.preventDefault(); cycle(-1); return; }
      if (code === 39 || code === 68) { e.preventDefault(); cycle(1); return; }
      if (code === 9 || code === 13) { e.preventDefault(); accept(); return; }
      if (code === 27) { e.preventDefault(); cancel(); return; }
    }
    if (origKeyDown) return origKeyDown.apply(this, arguments);
  };

  GC.install = install;
  setTimeout(function () { try { install(); } catch (e) {} }, 0);

})(Blockly);
