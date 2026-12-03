/**
 * @license
 * Ghost Block Completion for Scratch Blocks (remixwarp fork)
 * 幽灵积木代码补全系统：像 VS Code 一样在当前积木链下方渲染半透明候选积木，
 * Tab/Enter 接受并用 XML 还原插入，← → / A D 切换候选，Esc 取消。
 * 补全框边框读取当前编辑器主题主色（--ui-primary），不使用固定变体色。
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

  // ---------- 补全示例库（来自 rw积木XML补全库.html 的优质片段） ----------
  var EXAMPLES = [
    {id: 'lib1-tpl', name: '移到坐标', types: ["event_whenflagclicked", "motion_gotoxy"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="motion_gotoxy"><value name="X"><shadow type="math_number"><field name="NUM">-80</field></shadow></value><value name="Y"><shadow type="math_number"><field name="NUM">0</field></shadow></value></block></next></block>'},
    {id: 'lib2-tpl', name: '定位+换装+循环播放', types: ["event_whenflagclicked", "motion_gotoxy", "looks_switchcostumeto", "control_forever", "sound_playuntildone"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="motion_gotoxy"><value name="X"><shadow type="math_number"><field name="NUM">0</field></shadow></value><value name="Y"><shadow type="math_number"><field name="NUM">0</field></shadow></value><next><block type="looks_switchcostumeto"><value name="COSTUME"><shadow type="looks_costume"><field name="COSTUME">stage1</field></shadow></value><next><block type="control_forever"><statement name="SUBSTACK"><block type="sound_playuntildone"><value name="SOUND_MENU"><shadow type="sound_sounds_menu"><field name="SOUND_MENU">bgm</field></shadow></value></block></statement></block></next></block></next></block></next></block>'},
    {id: 'lib13-tpl', name: '隐藏角色', types: ["event_whenflagclicked", "looks_hide"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="looks_hide"></block></next></block>'},
    {id: 'lib18-tpl', name: '显示角色', types: ["event_whenflagclicked", "looks_show"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="looks_show"></block></next></block>'},
    {id: 'lib17-tpl', name: '按键移动控制', types: ["event_whenkeypressed", "control_repeat_until", "sensing_keypressed", "motion_changexby", "control_if", "operator_gt", "motion_xposition", "motion_setx"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenkeypressed"><field name="KEY_OPTION">right arrow</field><next><block type="control_repeat_until"><value name="CONDITION"><block type="sensing_keypressed"><value name="KEY_OPTION"><shadow type="sensing_keyoptions"><field name="KEY_OPTION">left arrow</field></shadow></value></block></value><statement name="SUBSTACK"><block type="motion_changexby"><value name="DX"><shadow type="math_number"><field name="NUM">10</field></shadow></value><next><block type="control_if"><value name="CONDITION"><block type="operator_gt"><value name="OPERAND1"><shadow type="text"><field name="TEXT"></field></shadow><block type="motion_xposition"></block></value><value name="OPERAND2"><shadow type="text"><field name="TEXT">240</field></shadow></value></block></value><statement name="SUBSTACK"><block type="motion_setx"><value name="X"><shadow type="math_number"><field name="NUM">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>'},
    {id: 'lib19-tpl', name: '开启视频侦测', types: ["event_whenflagclicked", "videoSensing_videoToggle", "videoSensing_setVideoTransparency"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="videoSensing_videoToggle"><value name="VIDEO_STATE"><shadow type="videoSensing_menu_VIDEO_STATE"><field name="VIDEO_STATE">on</field></shadow></value><next><block type="videoSensing_setVideoTransparency"><value name="TRANSPARENCY"><shadow type="math_number"><field name="NUM">20</field></shadow></value></block></next></block></next></block>'},
    {id: 'lib19-m2-a', name: '视频侦测跟随', types: ["event_whenflagclicked", "videoSensing_videoToggle", "videoSensing_setVideoTransparency", "motion_gotoxy", "control_forever", "control_if", "operator_gt", "videoSensing_videoOn", "motion_movesteps", "operator_divide", "videoSensing_videoOn", "looks_nextcostume"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="videoSensing_videoToggle"><value name="VIDEO_STATE"><shadow type="videoSensing_menu_VIDEO_STATE"><field name="VIDEO_STATE">on</field></shadow></value><next><block type="videoSensing_setVideoTransparency"><value name="TRANSPARENCY"><shadow type="math_number"><field name="NUM">50</field></shadow></value><next><block type="motion_gotoxy"><value name="X"><shadow type="math_number"><field name="NUM">0</field></shadow></value><value name="Y"><shadow type="math_number"><field name="NUM">0</field></shadow></value><next><block type="control_forever"><statement name="SUBSTACK"><block type="control_if"><value name="CONDITION"><block type="operator_gt"><value name="OPERAND1"><shadow type="text"><field name="TEXT"></field></shadow><block type="videoSensing_videoOn"><value name="ATTRIBUTE"><shadow type="videoSensing_menu_ATTRIBUTE"><field name="ATTRIBUTE">motion</field></shadow></value><value name="SUBJECT"><shadow type="videoSensing_menu_SUBJECT"><field name="SUBJECT">this sprite</field></shadow></value></block></value><value name="OPERAND2"><shadow type="text"><field name="TEXT">10</field></shadow></value></block></value><statement name="SUBSTACK"><block type="motion_movesteps"><value name="STEPS"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="operator_divide"><value name="NUM1"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="videoSensing_videoOn"><value name="ATTRIBUTE"><shadow type="videoSensing_menu_ATTRIBUTE"><field name="ATTRIBUTE">direction</field></shadow></value><value name="SUBJECT"><shadow type="videoSensing_menu_SUBJECT"><field name="SUBJECT">this sprite</field></shadow></value></block></value><value name="NUM2"><shadow type="math_number"><field name="NUM">10</field></shadow></value></block></value><next><block type="looks_nextcostume"></block></next></block></statement></block></statement></block></next></block></next></block></next></block></next></block>'},
    {id: 'lib20-m2-a', name: '广播启动表演', types: ["event_whenbroadcastreceived", "looks_show", "looks_switchcostumeto", "motion_gotoxy", "looks_setsizeto", "looks_sayforsecs", "control_repeat", "motion_changexby", "event_broadcast", "looks_switchbackdropto"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenbroadcastreceived"><field name="BROADCAST_OPTION" id="broadcastMsgId-w3" variabletype="broadcast_msg">w3</field><next><block type="looks_show"><next><block type="looks_switchcostumeto"><value name="COSTUME"><shadow type="looks_costume"><field name="COSTUME">汽艇</field></shadow></value><next><block type="motion_gotoxy"><value name="X"><shadow type="math_number"><field name="NUM">-230</field></shadow></value><value name="Y"><shadow type="math_number"><field name="NUM">-75</field></shadow></value><next><block type="looks_setsizeto"><value name="SIZE"><shadow type="math_number"><field name="NUM">70</field></shadow></value><next><block type="looks_sayforsecs"><value name="MESSAGE"><shadow type="text"><field name="TEXT">现在来到大海上了，一起冲冲浪</field></shadow></value><value name="SECS"><shadow type="math_number"><field name="NUM">2</field></shadow></value><next><block type="control_repeat"><value name="TIMES"><shadow type="math_whole_number"><field name="NUM">50</field></shadow></value><statement name="SUBSTACK"><block type="motion_changexby"><value name="DX"><shadow type="math_number"><field name="NUM">10</field></shadow></value></block></statement><next><block type="event_broadcast"><value name="BROADCAST_INPUT"><shadow type="event_broadcast_menu"><field name="BROADCAST_OPTION" id="broadcastMsgId-w4" variabletype="broadcast_msg">w4</field></shadow></value><next><block type="looks_switchbackdropto"><value name="BACKDROP"><shadow type="looks_backdrops"><field name="BACKDROP">海底</field></shadow></value></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block>'},
    {id: 'lib21-tpl', name: '绿旗启动', types: ["event_whenflagclicked"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"></block>'},
    {id: 'lib5-tpl', name: '坐标初始化', types: ["control_start_as_clone", "motion_setx", "data_itemoflist", "motion_sety", "data_itemoflist", "looks_switchcostumeto", "data_lengthoflist", "looks_show"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="control_start_as_clone"><next><block type="motion_setx"><value name="X"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="data_itemoflist"><field name="LIST">x</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">last</field></shadow></value></block></value><next><block type="motion_sety"><value name="Y"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="data_itemoflist"><field name="LIST">y</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">last</field></shadow></value></block></value><next><block type="looks_switchcostumeto"><value name="COSTUME"><shadow type="looks_costume"><field name="COSTUME"></field></shadow><block type="data_lengthoflist"><field name="LIST">x</field></block></value><next><block type="looks_show"></block></next></block></next></block></next></block></next></block>'},
    {id: 'lib7-tpl', name: '坐标+广播初始化', types: ["event_whenbroadcastreceived", "looks_hide", "data_deleteoflist", "data_deleteoflist", "data_deleteoflist"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenbroadcastreceived"><field name="BROADCAST_OPTION">初始化</field><next><block type="looks_hide"><next><block type="data_deleteoflist"><field name="LIST">x</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">all</field></shadow></value><next><block type="data_deleteoflist"><field name="LIST">y</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">all</field></shadow></value><next><block type="data_deleteoflist"><field name="LIST">邻接矩阵</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">all</field></shadow></value></block></next></block></next></block></next></block></next></block>'},
    {id: 'lib9-tpl', name: '返回值计算', types: ["procedures_definition", "control_if_else", "operator_gt", "argument_reporter_string_number", "argument_reporter_string_number", "data_setvariableto", "argument_reporter_string_number", "data_setvariableto", "argument_reporter_string_number"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="procedures_definition"><next><block type="control_if_else"><value name="CONDITION"><block type="operator_gt"><value name="OPERAND1"><shadow type="text"><field name="TEXT"></field></shadow><block type="argument_reporter_string_number"><field name="VALUE">a</field></block></value><value name="OPERAND2"><shadow type="text"><field name="TEXT"></field></shadow><block type="argument_reporter_string_number"><field name="VALUE">b</field></block></value></block></value><statement name="SUBSTACK"><block type="data_setvariableto"><field name="VARIABLE">retVal</field><value name="VALUE"><shadow type="text"><field name="TEXT"></field></shadow><block type="argument_reporter_string_number"><field name="VALUE">a</field></block></value></block></statement><statement name="SUBSTACK2"><block type="data_setvariableto"><field name="VARIABLE">retVal</field><value name="VALUE"><shadow type="text"><field name="TEXT"></field></shadow><block type="argument_reporter_string_number"><field name="VALUE">b</field></block></value></block></statement></block></next></block>'},
    {id: 'lib12-tpl', name: '随机数处理', types: ["procedures_definition", "data_deleteoflist", "control_repeat", "argument_reporter_string_number", "data_addtolist", "operator_random"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="procedures_definition"><next><block type="data_deleteoflist"><field name="LIST">随机数</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">all</field></shadow></value><next><block type="control_repeat"><value name="TIMES"><shadow type="math_whole_number"><field name="NUM">10</field></shadow><block type="argument_reporter_string_number"><field name="VALUE">n</field></block></value><statement name="SUBSTACK"><block type="data_addtolist"><field name="LIST">随机数</field><value name="ITEM"><shadow type="text"><field name="TEXT"></field></shadow><block type="operator_random"><value name="FROM"><shadow type="math_number"><field name="NUM">1</field></shadow></value><value name="TO"><shadow type="math_number"><field name="NUM">200</field></shadow></value></block></value></block></statement></block></next></block></next></block>'},
    {id: 'lib3-tpl', name: '栈操作', types: ["procedures_definition", "data_addtolist", "argument_reporter_string_number"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="procedures_definition"><next><block type="data_addtolist"><field name="LIST">stack</field><value name="ITEM"><shadow type="text"><field name="TEXT"></field></shadow><block type="argument_reporter_string_number"><field name="VALUE">n</field></block></value></block></next></block>'},
    {id: 'lib4-tpl', name: '栈弹值', types: ["procedures_definition", "data_setvariableto", "data_itemoflist", "data_deleteoflist"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="procedures_definition"><next><block type="data_setvariableto"><field name="VARIABLE">popValue</field><value name="VALUE"><shadow type="text"><field name="TEXT"></field></shadow><block type="data_itemoflist"><field name="LIST">stack</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">last</field></shadow></value></block></value><next><block type="data_deleteoflist"><field name="LIST">stack</field><value name="INDEX"><shadow type="math_integer"><field name="NUM">last</field></shadow></value></block></next></block></next></block>'},
    {id: 'lib6-tpl', name: '广播初始化', types: ["event_whenbroadcastreceived", "looks_setsizeto", "looks_hide"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenbroadcastreceived"><field name="BROADCAST_OPTION">初始化</field><next><block type="looks_setsizeto"><value name="SIZE"><shadow type="math_number"><field name="NUM">5</field></shadow></value><next><block type="looks_hide"></block></next></block></next></block>'},
    {id: 'lib8-tpl', name: '广播分组', types: ["event_whenbroadcastreceived", "looks_switchcostumeto"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenbroadcastreceived"><field name="BROADCAST_OPTION">当角色被双击时</field><next><block type="looks_switchcostumeto"><value name="COSTUME"><shadow type="looks_costume"><field name="COSTUME">opened</field></shadow></value></block></next></block>'},
    {id: 'lib10-tpl', name: '递推计算', types: ["procedures_definition", "data_setvariableto", "data_setvariableto", "control_repeat", "argument_reporter_string_number", "data_setvariableto", "operator_multiply", "data_variable", "data_variable", "data_changevariableby"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="procedures_definition"><next><block type="data_setvariableto"><field name="VARIABLE">retVal</field><value name="VALUE"><shadow type="text"><field name="TEXT">1</field></shadow></value><next><block type="data_setvariableto"><field name="VARIABLE">i</field><value name="VALUE"><shadow type="text"><field name="TEXT">1</field></shadow></value><next><block type="control_repeat"><value name="TIMES"><shadow type="math_whole_number"><field name="NUM">10</field></shadow><block type="argument_reporter_string_number"><field name="VALUE">n</field></block></value><statement name="SUBSTACK"><block type="data_setvariableto"><field name="VARIABLE">retVal</field><value name="VALUE"><shadow type="text"><field name="TEXT"></field></shadow><block type="operator_multiply"><value name="NUM1"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="data_variable"><field name="VARIABLE">retVal</field></block></value><value name="NUM2"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="data_variable"><field name="VARIABLE">i</field></block></value></block></value><next><block type="data_changevariableby"><field name="VARIABLE">i</field><value name="VALUE"><shadow type="math_number"><field name="NUM">1</field></shadow></value></block></next></block></statement></block></next></block></next></block></next></block>'},
    {id: 'lib15-tpl', name: '循环绘制', types: ["procedures_definition", "control_repeat", "data_changevariableby", "motion_turnright", "data_variable", "motion_movesteps", "operator_multiply", "operator_mathop", "data_variable", "data_variable"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="procedures_definition"><value name="custom_block"><shadow type="procedures_prototype"><mutation proccode="绘图" argumentids="[]" argumentnames="[]" argumentdefaults="[]" warp="false"/></shadow></value><next><block type="control_repeat"><value name="TIMES"><shadow type="math_whole_number"><field name="NUM">180</field></shadow></value><statement name="SUBSTACK"><block type="data_changevariableby"><field name="VARIABLE" id="`uHpY{QU)f2/)xKTxqb@">角度</field><value name="VALUE"><shadow type="math_number"><field name="NUM">45</field></shadow></value><next><block type="motion_turnright"><value name="DEGREES"><shadow type="math_number"><field name="NUM">15</field></shadow><block type="data_variable"><field name="VARIABLE" id="`uHpY{QU)f2/)xKTxqb@">角度</field></block></value><next><block type="motion_movesteps"><value name="STEPS"><shadow type="math_number"><field name="NUM">10</field></shadow><block type="operator_multiply"><value name="NUM1"><shadow type="math_number"><field name="NUM"></field></shadow><block type="operator_mathop"><field name="OPERATOR">sin</field><value name="NUM"><shadow type="math_number"><field name="NUM"></field></shadow><block type="data_variable"><field name="VARIABLE" id="`uHpY{QU)f2/)xKTxqb@">角度</field></block></value></block></value><value name="NUM2"><shadow type="math_number"><field name="NUM"></field></shadow><block type="data_variable"><field name="VARIABLE" id="S@|B2lCdxF?+@J|f%.)f">移动距离</field></block></value></block></value></block></next></block></next></block></statement></block></next></block>'},
    {id: 'lib11-tpl', name: '变量计算', types: ["event_whenflagclicked", "procedures_call", "looks_say", "data_variable"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenflagclicked"><next><block type="procedures_call"><next><block type="looks_say"><value name="MESSAGE"><shadow type="text"><field name="TEXT"></field></shadow><block type="data_variable"><field name="VARIABLE">retVal</field></block></value></block></next></block></next></block>'}
  ];

  // ---------- 规则型补全模板（文档 E/V/L/C/K/M/S 类） ----------
  // 每条: {match: 检测函数名, label, xml}
  function wrapXml(inner) {
    return inner;
  }
  var RULES = [
    // 画笔：落笔后没有抬笔 -> 补抬笔
    {id: 'pen-penup', label: '抬笔', when: function(sig){
      return sig.indexOf('pen_penDown') >= 0 && sig.indexOf('pen_penUp') < 0;
    }, xml: '<block type="pen_penUp"/>'},
    // 外观：显示后立即隐藏 / 隐藏后立即显示 -> 补等待
    {id: 'show-hide-wait', label: '插入等待', when: function(sig){
      for (var i=0;i<sig.length-1;i++){
        if ((sig[i]==='looks_show'&&sig[i+1]==='looks_hide')||(sig[i]==='looks_hide'&&sig[i+1]==='looks_show')) return true;
      }
      return false;
    }, xml: '<block type="control_wait"><value name="DURATION"><shadow type="math_number"><field name="NUM">0.5</field></shadow></value></block>'},
    // 克隆：创建克隆体但同链无删除 -> 补删除此克隆体
    {id: 'clone-delete', label: '删除此克隆体', when: function(sig){
      return (sig.indexOf('control_create_clone_of')>=0 && sig.indexOf('control_delete_this_clone')<0);
    }, xml: '<block type="control_delete_this_clone"/>'},
    // 运动：移动但无面向 -> 补面向鼠标指针
    {id: 'move-heading', label: '面向鼠标指针', when: function(sig){
      var hasMove = sig.indexOf('motion_movesteps')>=0||sig.indexOf('motion_glidesecstoxy')>=0;
      var hasHeading = sig.indexOf('motion_pointtowards')>=0||sig.indexOf('motion_pointindirection')>=0;
      return hasMove && !hasHeading;
    }, xml: '<block type="motion_pointtowards"><value name="TOWARDS"><shadow type="motion_pointtowards_menu"><field name="TOWARDS">_mouse_</field></shadow></value></block>'},
    // 声音：播放声音但无停止 -> 补停止所有声音
    {id: 'sound-stop', label: '停止所有声音', when: function(sig){
      return sig.indexOf('sound_playuntildone')>=0 && sig.indexOf('sound_stopallsounds')<0;
    }, xml: '<block type="sound_stopallsounds"/>'},
    // 列表：重复添加项 -> 补删除全部项（初始化）
    {id: 'list-clear', label: '删除列表全部项目', when: function(sig, blocks){
      var addCount=0;
      for (var i=0;i<blocks.length;i++) if (blocks[i].type==='data_addtolist') addCount++;
      return addCount>=2;
    }, xml: '<block type="data_deletealloflist"><field name="LIST" variabletype="list">列表</field></block>'},
    // 变量：增加变量但链内无设为0 -> 补初始化
    {id: 'var-init', label: '变量设为 0', when: function(sig){
      return sig.indexOf('data_changevariableby')>=0 && sig.indexOf('data_setvariableto')<0;
    }, xml: '<block type="data_setvariableto"><field name="VARIABLE">变量</field><value name="VALUE"><shadow type="math_number"><field name="NUM">0</field></shadow></value></block>'},
    // 控制：forever 内无 if -> 补如果那么
    {id: 'loop-if', label: '如果那么', when: function(sig, blocks){
      return sig.indexOf('control_forever')>=0 && sig.indexOf('control_if')<0;
    }, xml: '<block type="control_if"><value name="CONDITION"><shadow type="operator_lt"><value name="OPERAND1"><shadow type="math_number"><field name="NUM">0</field></shadow></value><value name="OPERAND2"><shadow type="math_number"><field name="NUM">10</field></shadow></value></shadow></value></block>'}
  ];

  // ---------- 状态 ----------
  var host = null;          // 幽灵浮层容器
  var ghostSvg = null;      // 当前幽灵 SVG 克隆
  var candidates = [];      // 当前候选 [{label, xml}]
  var candIndex = 0;
  var activeWorkspace = null;
  var enabled = true;
  var dismissedKey = '';    // 本次会话已取消的位置 key
  var scanTimer = null;
  var svgCache = {};   // 候选 id -> 克隆的 SVG DOM（避免重复临时渲染）

  // ---------- 工具 ----------
  function getAccentColor() {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue('--ui-primary').trim();
      if (v) return v;
    } catch (e) {}
    try {
      var v2 = getComputedStyle(document.body).getPropertyValue('--ui-primary').trim();
      if (v2) return v2;
    } catch (e) {}
    return '#75c1c4';
  }

  function hexToRgba(hex, alpha) {
    if (!hex) return 'rgba(117,193,196,' + alpha + ')';
    hex = hex.trim();
    var m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
    if (!m) return hex;
    var h = m[1];
    if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    var r = parseInt(h.slice(0,2),16), g = parseInt(h.slice(2,4),16), b = parseInt(h.slice(4,6),16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  // 收集当前主工作区的顶层链（沿 next），返回每条链的 {sig, blocks, firstBlock}
  function collectChains(ws) {
    var chains = [];
    var tops = ws.getTopBlocks(true);
    for (var i = 0; i < tops.length; i++) {
      var b = tops[i];
      var sig = [], blocks = [];
      var guard = 0;
      while (b && guard++ < 200) {
        sig.push(b.type);
        blocks.push(b);
        var next = null;
        try { next = b.getNextBlock(); } catch (e) {}
        b = next;
      }
      if (sig.length) chains.push({sig: sig, blocks: blocks, firstBlock: blocks[0]});
    }
    return chains;
  }

  // 检测当前链能给出哪些补全候选
  function detectCandidates(ws) {
    var out = [];
    var chains = collectChains(ws);
    for (var c = 0; c < chains.length; c++) {
      var chain = chains[c];
      // 规则型
      for (var r = 0; r < RULES.length; r++) {
        var rule = RULES[r];
        var ok = false;
        try { ok = rule.when(chain.sig, chain.blocks); } catch (e) {}
        if (ok) out.push({id: rule.id, label: rule.label, xml: rule.xml, chain: chain});
      }
      // 示例型：链前缀能匹配示例的前 1~2 个 opcode 时给出补全
      var prefix = chain.sig.slice(0, 2).join('>');
      for (var e = 0; e < EXAMPLES.length; e++) {
        var ex = EXAMPLES[e];
        var exPrefix = ex.types.slice(0, 2).join('>');
        // 只有当当前链过短（<=3 块）且与示例前缀同类时，才提示示例补全
        if (chain.sig.length <= 3 && prefix === exPrefix) {
          out.push({id: ex.id, label: ex.name, xml: ex.xml, chain: chain});
        }
      }
    }
    return out;
  }

  function chainKey(cands) {
    if (!cands.length) return '';
    var c = cands[0].chain;
    return (c.firstBlock ? c.firstBlock.id : '') + '|' + c.sig.join('>');
  }

  // ---------- 渲染幽灵积木 ----------
  function ensureHost() {
    if (host && host.parentNode) return host;
    host = document.createElement('div');
    host.className = 'blocklyGhostHost';
    host.style.cssText = 'position:fixed;z-index:10000;pointer-events:auto;display:none;';
    document.body.appendChild(host);
    return host;
  }

  function renderGhost() {
    if (!candidates.length || !activeWorkspace) { clearGhost(); return; }
    var cand = candidates[candIndex];
    var accent = getAccentColor();
    var h = ensureHost();
    h.innerHTML = '';

    // 优先使用缓存的 SVG
    var clone = null;
    if (svgCache[cand.id]) {
      clone = svgCache[cand.id].cloneNode(true);
    }
    // 在主 workspace 临时渲染候选 XML（放到视口外），克隆 SVG 后移除临时块。
    var tempIds = [];
    if (!clone) try {
      var dom = Blockly.Xml.textToDom('<xml xmlns="http://www.w3.org/1999/xhtml">' + cand.xml + '</xml>');
      // 记录渲染前已有的块 id
      var before = {};
      var existings = activeWorkspace.getTopBlocks(true);
      for (var k = 0; k < existings.length; k++) before[existings[k].id] = true;
      Blockly.Events.disable();
      var ids = Blockly.Xml.domToWorkspace(dom, activeWorkspace);
      tempIds = ids || [];
      // domToWorkspace 返回的是 id 数组
      var firstNew = null;
      for (var n = 0; n < tempIds.length; n++) {
        var nb = activeWorkspace.getBlockById ? activeWorkspace.getBlockById(tempIds[n]) : null;
        if (nb && !firstNew) { firstNew = nb; break; }
      }
      if (!firstNew) {
        // 兜底：找新增的顶层块
        var after = activeWorkspace.getTopBlocks(true);
        for (var a = 0; a < after.length; a++) if (!before[after[a].id]) { firstNew = after[a]; break; }
      }
      if (firstNew && firstNew.getSvgRoot) {
        // 强制渲染
        if (firstNew.render) firstNew.render();
        clone = firstNew.getSvgRoot().cloneNode(true);
      }
    } catch (e) {
      clone = null;
    } finally {
      // 移除临时块
      try {
        for (var d = 0; d < tempIds.length; d++) {
          var tb = activeWorkspace.getBlockById ? activeWorkspace.getBlockById(tempIds[d]) : null;
          if (tb) tb.dispose(false, false);
        }
      } catch (e2) {}
      try { Blockly.Events.enable(); } catch (e3) {}
    }
    if (!clone) { clearGhost(); return; }

    // 缓存原始 SVG（样式修改前）
    try { if (!svgCache[cand.id]) svgCache[cand.id] = clone.cloneNode(true); } catch (e) {}

    // 幽灵样式：半透明 + 主题主色虚线边框
    try {
      var paths = clone.querySelectorAll('path');
      for (var i = 0; i < paths.length; i++) {
        var p = paths[i];
        var fill = p.getAttribute('fill');
        if (fill && fill !== 'none') {
          p.setAttribute('fill-opacity', '0.35');
          p.setAttribute('stroke', accent);
          p.setAttribute('stroke-width', '2');
          p.setAttribute('stroke-dasharray', '6 4');
        }
      }
      clone.setAttribute('opacity', '0.85');
    } catch (e) {}

    clone.style.cssText = 'display:block;';
    h.appendChild(clone);

    // 候选切换标签（像 VS Code 的 1/2 提示）
    var label = document.createElement('div');
    var idx = candIndex + 1, total = candidates.length;
    label.className = 'blocklyGhostLabel';
    label.textContent = cand.label + ' · ' + idx + '/' + total + ' · ←→切换 Tab应用';
    label.style.cssText = 'position:absolute;left:0;top:-22px;white-space:nowrap;font:12px/1.4 sans-serif;' +
      'color:#fff;background:' + accent + ';padding:2px 8px;border-radius:4px;box-shadow:0 1px 3px rgba(0,0,0,.25);';
    h.appendChild(label);

    // 定位：出现在触发积木链最下方积木的屏幕位置
    var pos = anchorPosition(cand.chain);
    h.style.left = pos.x + 'px';
    h.style.top = pos.y + 'px';
    h.style.display = 'block';

    // 保存清理引用
    ghostSvg = clone;
  }

  function anchorPosition(chain) {
    var fallback = {x: 120, y: 120};
    if (!chain || !chain.blocks.length || !activeWorkspace) return fallback;
    var last = chain.blocks[chain.blocks.length - 1];
    try {
      var svg = last.getSvgRoot && last.getSvgRoot();
      if (svg && svg.getBoundingClientRect) {
        var r = svg.getBoundingClientRect();
        return {x: Math.max(8, r.left), y: Math.max(8, r.bottom + 4)};
      }
      var xy = last.getRelativeToSurfaceXY();
      var scaled = activeWorkspace.getScale ? activeWorkspace.getScale() : 1;
      var canvas = activeWorkspace.getCanvas ? activeWorkspace.getCanvas() : null;
      if (canvas && canvas.getBoundingClientRect) {
        var cr = canvas.getBoundingClientRect();
        return {x: Math.max(8, cr.left + xy.x * scaled), y: Math.max(8, cr.top + (xy.y + 48) * scaled)};
      }
    } catch (e) {}
    return fallback;
  }

  function clearGhost() {
    if (host) { host.style.display = 'none'; host.innerHTML = ''; }
    ghostSvg = null;
  }

  // ---------- 接受补全 ----------
  function accept() {
    if (!candidates.length || !activeWorkspace) return;
    var cand = candidates[candIndex];
    var xml = cand.xml;
    var chain = cand.chain;
    try {
      // 兼容变量/列表字段：缺 id 时由 Blockly 自动创建（domToWorkspace 会处理）
      var dom = Blockly.Xml.textToDom('<xml xmlns="http://www.w3.org/1999/xhtml">' + xml + '</xml>');
      Blockly.Events.setGroup(true);
      var ids = Blockly.Xml.domToWorkspace(dom, activeWorkspace);
      // 把首块接到触发链尾部（domToWorkspace 返回 id 数组）
      if (ids && ids.length && chain && chain.blocks.length) {
        var last = chain.blocks[chain.blocks.length - 1];
        var firstNew = activeWorkspace.getBlockById ? activeWorkspace.getBlockById(ids[0]) : null;
        if (firstNew && last.nextConnection && firstNew.previousConnection) {
          try { last.nextConnection.connect(firstNew.previousConnection); } catch (e) {}
        }
      }
      Blockly.Events.setGroup(false);
    } catch (e) {
      try { Blockly.Events.setGroup(false); } catch (e2) {}
    }
    // 接受后隐藏，短暂延迟再扫描下一级补全
    clearGhost();
    dismissedKey = '';
    scheduleScan(250);
  }

  function cancel() {
    if (!candidates.length) return;
    dismissedKey = chainKey(candidates);
    clearGhost();
  }

  function cycle(dir) {
    if (candidates.length < 2) return;
    candIndex = (candIndex + dir + candidates.length) % candidates.length;
    renderGhost();
  }

  // ---------- 扫描触发 ----------
  function scan() {
    if (!enabled) { clearGhost(); return; }
    var ws = activeWorkspace || (Blockly.getMainWorkspace && Blockly.getMainWorkspace());
    if (!ws || ws.options && ws.options.readOnly) { clearGhost(); return; }
    activeWorkspace = ws;
    var cands = detectCandidates(ws);
    if (!cands.length) { clearGhost(); return; }
    var key = chainKey(cands);
    if (key && key === dismissedKey) { clearGhost(); return; }
    candidates = cands;
    candIndex = 0;
    renderGhost();
  }

  function scheduleScan(delay) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, delay || 300);
  }

  // ---------- 安装钩子 ----------
  function install() {
    if (GC.installed) return;
    GC.installed = true;
    // 读取开关配置：从主 workspace options
    var ws = Blockly.getMainWorkspace && Blockly.getMainWorkspace();
    if (ws && ws.options && ws.options.ghostCompletion) {
      var cfg = ws.options.ghostCompletion;
      if (typeof cfg.enabled === 'boolean') enabled = cfg.enabled;
    }
    // 监听 workspace 变化（738 = BLOCK_CHANGE 等，用 addChangeListener 全量）
    if (ws && ws.addChangeListener) {
      ws.addChangeListener(function (ev) {
        if (!enabled) return;
        if (ev && (ev.isUiEvent || ev.type === 'selected')) return;
        scheduleScan(320);
      });
    }
    // 暴露手动触发
    GC.scan = function () { scan(); };
    GC.setEnabled = function (v) { enabled = !!v; if (!enabled) clearGhost(); else scheduleScan(200); };
    GC.isEnabled = function () { return enabled; };
    // 首次延迟扫描
    setTimeout(scan, 800);
  }

  // 包装全局 keydown：在 Blockly.onKeyDown_ 之前处理补全键
  var origKeyDown = Blockly.onKeyDown_;
  Blockly.onKeyDown_ = function (e) {
    if (enabled && candidates.length) {
      var code = e.keyCode;
      // ← (37) / A (65) 上一个；→ (39) / D (68) 下一个
      if (code === 37 || code === 65) { e.preventDefault(); cycle(-1); return; }
      if (code === 39 || code === 68) { e.preventDefault(); cycle(1); return; }
      // Tab (9) / Enter (13) 接受
      if (code === 9 || code === 13) { e.preventDefault(); accept(); return; }
      // Esc (27) 取消
      if (code === 27) { e.preventDefault(); cancel(); return; }
    }
    if (origKeyDown) return origKeyDown.apply(this, arguments);
  };

  // 暴露安装入口，由 scratch-gui 注入后调用；同时自举兜底
  GC.install = install;
  setTimeout(function () { try { install(); } catch (e) {} }, 0);

})(Blockly);
