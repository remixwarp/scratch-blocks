/**
 * @license
 * Ghost Block Completion for Scratch Blocks (remixwarp fork)
 * 幽灵积木代码补全系统：像 VS Code 一样在当前积木链下方渲染半透明候选积木，
 * Tab/Enter 接受并用 XML 还原插入，← → / A D 切换候选，Esc 取消。
 * 拖动积木后弹出 VS Code IntelliSense 风格补全列表：候选逐项高亮，← → 在
 * 「当前积木及拼接上下文」的多种补全方式间切换；再次拖动会丢弃旧框并聚焦新块。
 * 图标复用 scratch-gui 自带 SVG（cards/icon--prev、icon--next、menu-bar/check），
 * 以 CSS mask 内联，图标色随按钮文字色；面板配色直接绑定编辑器主题 CSS 变量
 * （--ui-modal-* / --ui-primary / --ui-secondary），自动适配浅色与深色模式。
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
    {id: 'lib17-tpl', name: '按键移动控制', types: ["event_whenkeypressed", "control_repeat_until", "sensing_keypressed", "motion_changexby", "control_if", "operator_gt", "motion_xposition", "motion_setx"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenkeypressed"><field name="KEY_OPTION">right arrow</field><next><block type="control_repeat_until"><value name="CONDITION"><block type="sensing_keypressed"><value name="KEY_OPTION"><shadow type="sensing_keyoptions"><field name="KEY_OPTION">left arrow</field></shadow></value></block></value><statement name="SUBSTACK"><block type="motion_changexby"><value name="DX"><shadow type="math_number"><field name="NUM">10</field></shadow></value><next><block type="control_if"><value name="CONDITION"><block type="operator_gt"><value name="OPERAND1"><shadow type="text"><field name="TEXT"></field></shadow><block type="motion_xposition"></block></value><value name="OPERAND2"><shadow type="text"><field name="TEXT">240</field></shadow></value></block></value><statement name="SUBSTACK"><block type="motion_setx"><value name="X"><shadow type="math_number"><field name="NUM">240</field></shadow></value></block></statement></block></next></block></statement></block></next></block>'},
    {id: 'lib20-m2-a', name: '广播启动表演', types: ["event_whenbroadcastreceived", "looks_show", "looks_switchcostumeto", "motion_gotoxy", "looks_setsizeto", "looks_sayforsecs", "control_repeat", "motion_changexby", "event_broadcast", "looks_switchbackdropto"], xml: '<block xmlns="http://www.w3.org/1999/xhtml" type="event_whenbroadcastreceived"><field name="BROADCAST_OPTION" id="broadcastMsgId-w3" variabletype="broadcast_msg">w3</field><next><block type="looks_show"><next><block type="looks_switchcostumeto"><value name="COSTUME"><shadow type="looks_costume"><field name="COSTUME">汽艇</field></shadow></value><next><block type="motion_gotoxy"><value name="X"><shadow type="math_number"><field name="NUM">-230</field></shadow></value><value name="Y"><shadow type="math_number"><field name="NUM">-75</field></shadow></value><next><block type="looks_setsizeto"><value name="SIZE"><shadow type="math_number"><field name="NUM">70</field></shadow></value><next><block type="looks_sayforsecs"><value name="MESSAGE"><shadow type="text"><field name="TEXT">现在来到大海上了，一起冲冲浪</field></shadow></value><value name="SECS"><shadow type="math_number"><field name="NUM">2</field></shadow></value><next><block type="control_repeat"><value name="TIMES"><shadow type="math_whole_number"><field name="NUM">50</field></shadow></value><statement name="SUBSTACK"><block type="motion_changexby"><value name="DX"><shadow type="math_number"><field name="NUM">10</field></shadow></value></block></statement><next><block type="event_broadcast"><value name="BROADCAST_INPUT"><shadow type="event_broadcast_menu"><field name="BROADCAST_OPTION" id="broadcastMsgId-w4" variabletype="broadcast_msg">w4</field></shadow></value><next><block type="looks_switchbackdropto"><value name="BACKDROP"><shadow type="looks_backdrops"><field name="BACKDROP">海底</field></shadow></value></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block></next></block>'},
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
  var host = null;          // 浮层容器
  var ghostSvg = null;      // 当前幽灵 SVG 克隆
  var candidates = [];      // 当前链的一组补全候选 [{label, xml, id}]
  var candIndex = 0;
  var activeWorkspace = null;
  var enabled = true;
  var dismissedKey = '';    // 本次会话已取消的位置 key
  var scanTimer = null;
  var svgCache = {};        // 候选 id -> 克隆的 SVG DOM
  var focusBlockId = null;  // 最近拖动的积木 id（补全聚焦对象）
  var focusChainKey = '';   // 当前聚焦链的 key
  var previewWorkspace = null; // 独立只读预览 workspace（对齐 xml.html）
  var shownChains = {};     // 本次会话中已展示并接受过的链 key（避免重复弹出）

  // ---------- 工具 ----------

  // 编辑器自带图标（scratch-gui），内联为 data URI，避免依赖 webpack import。
  // 这些 SVG 原为白色填充，用作 mask 时只取形状，颜色由按钮的 currentColor 决定。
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

  // 读取 documentElement 上的主题 CSS 变量（由 guiHelpers.applyGuiColors 写入，
  // 值为 hsla()/hex 字符串，浏览器可直接使用）。空则返回兜底值。
  function themeVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      if (v) return v;
    } catch (e) {}
    return fallback;
  }

  // 判断当前编辑器是否为深色主题：优先 color-scheme，其次 data-gui-theme 名称。
  function isDarkTheme() {
    var scheme = themeVar('--color-scheme', '');
    if (scheme === 'dark' || scheme === 'light') return scheme === 'dark';
    var name = '';
    try { name = document.documentElement.getAttribute('data-gui-theme') || ''; } catch (e) {}
    if (/dark|midnight|night/i.test(name)) return true;
    return false;
  }

  // 面板整套配色。直接引用主题 CSS 变量——深色模式自动变深、浅色模式文字清晰。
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
      // VS Code IntelliSense 选中项高亮 / 预览背景
      selectionBg: themeVar('--ui-primary', dark ? '#094771' : '#cce5ff'),
      selectionFg: themeVar('--ui-modal-header-foreground', dark ? '#ffffff' : '#1a1a1a'),
      previewBg: dark ? '#252526' : '#f7f8fa'
    };
  }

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

  // 找到包含指定 blockId 的链；若该块是子块(statement/input 内)，向上追溯到顶层链。
  function findChainForBlock (ws, blockId) {
    if (!blockId) return null;
    var chains = collectChains(ws);
    for (var i = 0; i < chains.length; i++) {
      for (var j = 0; j < chains[i].blocks.length; j++) {
        if (chains[i].blocks[j].id === blockId) return chains[i];
      }
    }
    // 拖动的是子块：向上找到顶层块，再匹配链
    var blk = ws.getBlockById && ws.getBlockById(blockId);
    if (blk) {
      var guard = 0;
      while (blk.getParent && blk.getParent() && guard++ < 100) blk = blk.getParent();
      if (blk) {
        for (var k = 0; k < chains.length; k++) {
          if (chains[k].firstBlock && chains[k].firstBlock.id === blk.id) return chains[k];
        }
      }
    }
    return null;
  }

  function chainIdentity (chain) {
    if (!chain || !chain.firstBlock) return '';
    return chain.firstBlock.id + '|' + chain.sig.join('>');
  }

  // 针对「当前拖动块所在链」生成 n 种补全候选（规则型 + 示例型）。
  // 不再跨链混合：左右键只在同一条链的多个补全方式之间切换。
  function detectCandidates (ws, chain) {
    var out = [];
    if (!chain) return out;
    // 规则型
    for (var r = 0; r < RULES.length; r++) {
      var rule = RULES[r];
      var ok = false;
      try { ok = rule.when(chain.sig, chain.blocks); } catch (e) {}
      if (ok) out.push({id: rule.id, label: rule.label, xml: rule.xml, chain: chain});
    }
    // 示例型：链前缀匹配示例前 1~2 个 opcode，且链较短时提示
    var prefix2 = chain.sig.slice(0, 2).join('>');
    var prefix1 = chain.sig.slice(0, 1).join('>');
    for (var e = 0; e < EXAMPLES.length; e++) {
      var ex = EXAMPLES[e];
      var ex2 = ex.types.slice(0, 2).join('>');
      var ex1 = ex.types.slice(0, 1).join('>');
      if (chain.sig.length <= 4 && (prefix2 === ex2 || prefix1 === ex1)) {
        out.push({id: ex.id, label: ex.name, xml: ex.xml, chain: chain});
      }
    }
    return out;
  }

  function chainKey(cands) {
    if (!cands.length) return '';
    var c = cands[0].chain;
    return (c.firstBlock ? c.firstBlock.id : '') + '|' + c.sig.join('>');
  }

  // ---------- 积木预览（对齐 xml.html：独立只读 workspace 渲染 + clone 顶层块 SVG） ----------
  function ensurePreviewWorkspace () {
    if (previewWorkspace) return previewWorkspace;
    try {
      var host = document.createElement('div');
      host.style.cssText = 'position:absolute;left:-10000px;top:0;width:800px;height:600px;';
      host.setAttribute('aria-hidden', 'true');
      document.body.appendChild(host);
      previewWorkspace = Blockly.inject(host, {
        readOnly: true, trashcan: false, scrollbars: false, sounds: false,
        toolbox: '<xml></xml>'
      });
    } catch (e) { previewWorkspace = null; }
    return previewWorkspace;
  }

  // 用独立只读 workspace 渲染候选 XML，clone 顶层块 SVG（其已含完整 next/statement 链），
  // 与 xml.html 的 flushPreviews 渲染方式一致：避免污染主工作区，字段文字/子链完整。
  function renderCandidateSvg (xmlText) {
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
      var pad = 8, minGap = 8, cursorY = 0, totalW = 0;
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

  // ---------- 渲染幽灵积木 ----------
  function ensureHost() {
    if (host && host.parentNode) return host;
    host = document.createElement('div');
    host.className = 'blocklyGhostHost';
    host.style.cssText = 'position:fixed;z-index:10000;pointer-events:auto;display:none;';
    document.body.appendChild(host);
    return host;
  }

  // 创建图标按钮：图标用编辑器自带 SVG 的 mask，颜色跟随按钮文字色（currentColor），
  // 因此浅色/深色模式下都能正确显示。事件阻止冒泡，避免落到 Blockly 画布。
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
      t.textContent = '应用';
      t.style.cssText = 'white-space:nowrap;';
      btn.appendChild(t);
    }

    btn.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); });
    if (!disabled) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        try { onClick(); } catch (err) {}
      });
    }
    return btn;
  }

  function renderGhost () {
    if (!candidates.length || !activeWorkspace) { clearGhost(); return; }
    var h = ensureHost();
    h.innerHTML = '';
    var theme = getTheme();
    var idx = candIndex + 1, total = candidates.length;

    // VS Code IntelliSense 风格：紧凑圆角卡片，主题配色 + 细边框 + 阴影
    h.style.cssText = 'position:fixed;z-index:10000;pointer-events:auto;display:none;' +
      'box-sizing:border-box;width:320px;max-height:380px;overflow:hidden;' +
      'background:' + theme.panelBg + ';color:' + theme.panelFg + ';' +
      'border:1px solid ' + theme.border + ';border-radius:8px;' +
      'box-shadow:0 8px 24px rgba(0,0,0,.28);' +
      'font:13px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;';

    // 顶部：候选列表（每项一行：图标 + 名称），当前项高亮 —— 对齐 VSCode 下拉项
    var list = document.createElement('div');
    list.className = 'blocklyGhostList';
    list.style.cssText = 'max-height:132px;overflow:auto;padding:4px 0;' +
      'border-bottom:1px solid ' + theme.subText + ';';
    candidates.forEach(function (cand, i) {
      var row = document.createElement('div');
      var active = (i === candIndex);
      row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:5px 12px;cursor:pointer;' +
        'background:' + (active ? theme.selectionBg : 'transparent') + ';' +
        'color:' + (active ? theme.selectionFg : theme.panelFg) + ';';
      // 类型图标（小方块）
      var icon = document.createElement('span');
      icon.style.cssText = 'flex:0 0 auto;width:12px;height:12px;border-radius:3px;' +
        'background:' + (active ? theme.headFg : theme.border) + ';opacity:.9;';
      row.appendChild(icon);
      var name = document.createElement('span');
      name.style.cssText = 'flex:1 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
      name.textContent = cand.label;
      row.appendChild(name);
      // 右侧快捷序号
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

    // 详情头：候选名 + 计数（对齐 VSCode 详情标题）
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;' +
      'padding:6px 12px;background:' + theme.headBg + ';color:' + theme.headFg + ';' +
      'font-weight:600;font-size:12px;';
    var headTitle = document.createElement('span');
    headTitle.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    headTitle.textContent = candidates[candIndex].label;
    head.appendChild(headTitle);
    var counter = document.createElement('span');
    counter.style.cssText = 'flex:0 0 auto;opacity:.9;font-size:11px;';
    counter.textContent = idx + ' / ' + total;
    head.appendChild(counter);
    h.appendChild(head);

    // 积木预览区：用独立只读 workspace 渲染（xml.html 方式）
    var preview = document.createElement('div');
    preview.style.cssText = 'position:relative;padding:8px 12px;min-height:48px;max-height:220px;overflow:auto;' +
      'background:' + theme.previewBg + ';';
    var cand = candidates[candIndex];
    var svg = null;
    if (svgCache[cand.id]) {
      svg = svgCache[cand.id].cloneNode(true);
    } else {
      svg = renderCandidateSvg(cand.xml);
      if (svg) { try { svgCache[cand.id] = svg.cloneNode(true); } catch (e) {} }
    }
    if (svg) {
      // 幽灵化：半透明填充 + 主色虚线描边
      try {
        var paths = svg.querySelectorAll('path');
        for (var p = 0; p < paths.length; p++) {
          var el = paths[p], fill = el.getAttribute('fill');
          if (fill && fill !== 'none') {
            el.setAttribute('fill-opacity', '0.4');
            el.setAttribute('stroke', getAccentColor());
            el.setAttribute('stroke-width', '2');
            el.setAttribute('stroke-dasharray', '5 3');
          }
        }
        svg.setAttribute('opacity', '0.9');
      } catch (e) {}
      preview.appendChild(svg);
    } else {
      var tip0 = document.createElement('span');
      tip0.style.cssText = 'opacity:.7;font-size:12px;';
      tip0.textContent = '预览不可用';
      preview.appendChild(tip0);
    }
    h.appendChild(preview);

    // 底部操作栏：上一个 / 应用 / 下一个
    var bar = document.createElement('div');
    bar.style.cssText = 'display:flex;gap:6px;padding:8px 12px 6px;border-top:1px solid ' + theme.subText + ';';
    var single = total < 2;
    bar.appendChild(makeIconButton('prev', '上一个（← / A）', function () { cycle(-1); }, theme, false, single));
    bar.appendChild(makeIconButton('apply', '应用补全（Tab / Enter）', function () { accept(); }, theme, true, false));
    bar.appendChild(makeIconButton('next', '下一个（→ / D）', function () { cycle(1); }, theme, false, single));
    h.appendChild(bar);

    var tip = document.createElement('div');
    tip.style.cssText = 'padding:0 12px 8px;text-align:center;font-size:11px;opacity:.75;color:' + theme.panelFg + ';';
    tip.textContent = '← → 切换补全方式 · Tab 应用 · Esc 取消';
    h.appendChild(tip);

    // 定位：出现在触发积木链最下方积木的屏幕位置
    var pos = anchorPosition(cand.chain);
    h.style.left = pos.x + 'px';
    h.style.top = pos.y + 'px';
    h.style.display = 'block';
    ghostSvg = svg;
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
  function accept () {
    if (!candidates.length || !activeWorkspace) return;
    var cand = candidates[candIndex];
    var xml = cand.xml;
    var chain = cand.chain;
    try {
      var dom = Blockly.Xml.textToDom('<xml xmlns="http://www.w3.org/1999/xhtml">' + xml + '</xml>');
      Blockly.Events.setGroup(true);
      var ids = Blockly.Xml.domToWorkspace(dom, activeWorkspace);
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
    // 接受后把该链标记为已处理，避免同一链反复弹出
    if (chain) shownChains[chainIdentity(chain)] = true;
    focusBlockId = null;
    clearGhost();
    dismissedKey = '';
    scheduleScan(250);
  }

  function cancel () {
    if (focusChainKey) shownChains[focusChainKey] = true;
    dismissedKey = chainKey(candidates);
    focusBlockId = null;
    clearGhost();
  }

  function cycle (dir) {
    if (candidates.length < 2) return;
    candIndex = (candIndex + dir + candidates.length) % candidates.length;
    renderGhost();
  }

  // ---------- 扫描触发 ----------
  function scan (opts) {
    if (!enabled) { clearGhost(); return; }
    opts = opts || {};
    var ws = activeWorkspace || (Blockly.getMainWorkspace && Blockly.getMainWorkspace());
    if (!ws || ws.options && ws.options.readOnly) { clearGhost(); return; }
    activeWorkspace = ws;

    // 必须存在"最近拖动的积木"才弹补全（拖动之后显示）
    if (!focusBlockId) { clearGhost(); return; }

    // 聚焦当前拖动块所在的链（含拼接上下文）
    var chain = findChainForBlock(ws, focusBlockId);
    if (!chain) { clearGhost(); return; }
    var ck = chainIdentity(chain);
    if (!ck) { clearGhost(); return; }

    // 本次会话已接受/取消过该链 -> 不再弹出
    if (shownChains[ck] && !opts.force) { clearGhost(); return; }

    var cands = detectCandidates(ws, chain);
    if (!cands.length) { clearGhost(); return; }

    var key = ck;
    if (key && key === dismissedKey && !opts.force) { clearGhost(); return; }

    candidates = cands;
    candIndex = 0;
    focusChainKey = ck;
    renderGhost();
  }

  function scheduleScan(delay) {
    if (scanTimer) clearTimeout(scanTimer);
    scanTimer = setTimeout(scan, delay || 300);
  }

  // ---------- 安装钩子 ----------
  function install () {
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
        // 拖动结束后：聚焦被拖动的块，立即丢弃旧框，再针对新块扫描
        var notUi = ev.isUiEvent !== true;  // undefined/null 都视为非 UI 事件
        var isDragEnd = ev.type === 'endDrag' || ev.type === 'drag' ||
          (ev.type === 'move' && notUi);
        if (isDragEnd && ev.blockId) {
          focusBlockId = ev.blockId;
          dismissedKey = '';
          focusChainKey = '';
          clearGhost();                 // 又拖了一个积木 -> 之前的框不显示
          scheduleScan(260);            // 针对新积木显示补全
          return;
        }
        // 其他结构变化不主动弹框（补全由拖动驱动）；已有框则按新链刷新
        if (ev.isUiEvent || ev.type === 'selected') return;
        if (focusBlockId) scheduleScan(320);
      });
    }
    GC.scan = function () { scan({force: true}); };
    GC.setEnabled = function (v) { enabled = !!v; if (!enabled) clearGhost(); else scheduleScan(200); };
    GC.isEnabled = function () { return enabled; };
    GC.reset = function () { shownChains = {}; focusBlockId = null; dismissedKey = ''; clearGhost(); };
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
